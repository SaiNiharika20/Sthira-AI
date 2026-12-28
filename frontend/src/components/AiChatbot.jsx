
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './AiChatbot.css';

const API_URL = 'http://localhost:8080/api/ai/chat';

function AiChatbot() {
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: "Hello! 👋 I'm Sthira AI, your personal family finance assistant. I can analyze your income, expenses, savings and budget. How can I help you today?"
        }
    ]);

    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth'
        });
    }, [messages, loading]);

    const suggestedQuestions = [
        "Analyze my family's financial situation",
        "How can I save more money?",
        "Am I staying within my budget?",
        "Give me a monthly savings plan"
    ];

    const sendMessage = async (customMessage) => {
        const message = (customMessage ?? input).trim();

        if (!message || loading) return;

        setMessages(previous => [
            ...previous,
            {
                role: 'user',
                content: message
            }
        ]);

        setInput('');
        setError('');
        setLoading(true);

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    message: message
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || 'Unable to get an AI response.'
                );
            }

            if (!data.answer) {
                throw new Error('Gemini returned an empty response.');
            }

            setMessages(previous => [
                ...previous,
                {
                    role: 'assistant',
                    content: data.answer
                }
            ]);

        } catch (err) {
            setError(
                err.message || 'Something went wrong. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    const clearChat = () => {
        setMessages([
            {
                role: 'assistant',
                content: "Hello again! 👋 I'm Sthira AI. What would you like to know about your family's finances?"
            }
        ]);

        setError('');
        setInput('');
    };

    const handleKeyDown = (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="sthira-chat-page">

            {/* Header */}
            <div className="chat-page-header">
                <div>
                    <span className="chat-header-label">
                        YOUR PERSONAL FINANCE ASSISTANT
                    </span>

                    <h1>Sthira AI Assistant</h1>

                    <p>
                        Get intelligent financial guidance for your family.
                    </p>
                </div>

                <button
                    className="chat-clear-button"
                    onClick={clearChat}
                    disabled={loading}
                >
                    ↻ New Chat
                </button>
            </div>

            {/* Chat Container */}
            <div className="chat-main-container">

                <div className="chat-top-bar">
                    <div className="chat-avatar">
                        ✨
                    </div>

                    <div className="chat-assistant-info">
                        <h3>Sthira AI</h3>
                        <span>
                            <span className="online-dot"></span>
                            Gemini AI Powered Assistant
                        </span>
                    </div>

                    <div className="chat-status">
                        Online
                    </div>
                </div>

                {/* Messages */}
                <div className="chat-messages">

                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={`chat-message ${
                                message.role === 'user'
                                    ? 'user-message'
                                    : 'assistant-message'
                            }`}
                        >
                            {message.role === 'assistant' && (
                                <div className="message-avatar">
                                    ✨
                                </div>
                            )}

                            <div className="message-content">
                                <div className="message-sender">
                                    {message.role === 'user'
                                        ? 'You'
                                        : 'Sthira AI'}
                                </div>

                                <div className="message-bubble">
                                    {message.role === 'assistant' ? (
                                        <div className="markdown-content">
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    table: ({ children, ...props }) => (
                                                        <div className="chat-markdown-table">
                                                            <table {...props}>
                                                                {children}
                                                            </table>
                                                        </div>
                                                    )
                                                }}
                                            >
                                                {message.content}
                                            </ReactMarkdown>
                                        </div>
                                    ) : (
                                        message.content
                                    )}
                                </div>
                            </div>

                            {message.role === 'user' && (
                                <div className="message-avatar user-avatar">
                                    👤
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Loading Animation */}
                    {loading && (
                        <div className="chat-message assistant-message">
                            <div className="message-avatar">
                                ✨
                            </div>

                            <div className="message-content">
                                <div className="message-sender">
                                    Sthira AI
                                </div>

                                <div className="message-bubble typing-bubble">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Error Message */}
                {error && (
                    <div className="chat-error">
                        {error}
                    </div>
                )}

                {/* Suggested Questions */}
                {messages.length === 1 && (
                    <div className="chat-suggestions">
                        <p>Try asking me:</p>

                        <div className="suggestion-list">
                            {suggestedQuestions.map((question, index) => (
                                <button
                                    key={index}
                                    onClick={() => sendMessage(question)}
                                    disabled={loading}
                                >
                                    {question}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Input Area */}
                <div className="chat-input-area">
                    <textarea
                        value={input}
                        onChange={(event) => setInput(event.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask Sthira AI about your family finances..."
                        rows="1"
                        disabled={loading}
                    />

                    <button
                        className="chat-send-button"
                        onClick={() => sendMessage()}
                        disabled={!input.trim() || loading}
                    >
                        {loading ? '...' : '➤'}
                    </button>
                </div>

                <p className="chat-footer-note">
                    Sthira AI provides educational financial guidance.
                    Always review important financial decisions carefully.
                </p>

            </div>
        </div>
    );
}

export default AiChatbot;
