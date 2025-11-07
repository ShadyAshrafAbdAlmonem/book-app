import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./BookDetail.css";

import { mockBookData } from "../../constants/mockBookDetails";

const BookDetail = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
 const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");


  useEffect(() => {
    const loadBook = async () => {
      try {

        const data = mockBookData[bookId];

        if (!data) throw new Error("Book not found");

        setBook(data);
        setComments(data.comments || []);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadBook();
  }, [bookId]);


  const formatNumber = (num) =>
    num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };


  const handleLike = () => {
    if (book) {
      setBook({ ...book, likes: book.likes + 1 });
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment = {
      id: `new-${Date.now()}`,
      userName: "CurrentUser",
      userAvatar: "https://picsum.photos/seed/currentuser/40/40.jpg",
      content: newComment,
      date: new Date().toISOString().split("T")[0],
      likes: 0,
    };

    setComments([comment, ...comments]);
    setNewComment("");
  };

  const handleCommentLike = (commentId) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === commentId ? { ...c, likes: c.likes + 1 } : c
      )
    );
  };

  const handleBuy = () => setShowPaymentModal(true);
  const handlePaymentMethodSelect = (method) =>
    setSelectedPaymentMethod(method);
  const handlePaymentSubmit = () => {
    if (!selectedPaymentMethod) {
      alert("Please select a payment method");
      return;
    }
    alert(
      `Processing payment for ${book.title} using ${selectedPaymentMethod}...`
    );
    setShowPaymentModal(false);
    setSelectedPaymentMethod("");
  };
  const handleBack = () => navigate(-1);


  if (loading) {
    return (
      <div className="book-detail-container page-container">
        <div className="loading-spinner">Loading book details…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="book-detail-container page-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="book-detail-container page-container">
      <div className="book-detail-card">
        <button className="back-button" onClick={handleBack}>
          Back
        </button>

        <div className="book-header">
          <div className="book-cover">
            <img src={book.coverImage} alt={book.title} />
          </div>

          <div className="book-info">
            <h1 className="book-title">{book.title}</h1>
            <div className="book-author">by {book.author}</div>

            <div className="book-meta">
              <div className="meta-item">
                <span className="meta-label">Published:</span>
                <span className="meta-value">
                  {formatDate(book.publishDate)}
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Pages:</span>
                <span className="meta-value">{book.pageCount}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Language:</span>
                <span className="meta-value">{book.language}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">ISBN:</span>
                <span className="meta-value">{book.isbn}</span>
              </div>
            </div>

            <div className="book-categories">
              {book.categories.map((cat) => (
                <span key={cat} className="category-tag">
                  {cat}
                </span>
              ))}
            </div>

            <div className="book-stats">
              <div className="stat-item">
                <span className="stat-value">
                  {formatNumber(book.likes)}
                </span>
                <span className="stat-label">Likes</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{book.rating}</span>
                <span className="stat-label">Rating</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">#{book.popularityRank}</span>
                <span className="stat-label">Popularity</span>
              </div>
            </div>

            <div className="book-actions">
              <button className="like-button" onClick={handleLike}>
                Like
              </button>
              <button className="buy-button" onClick={handleBuy}>
                Buy Now - ${book.price.toFixed(2)}
              </button>
            </div>
          </div>
        </div>

        <div className="book-description">
          <h2>Book Description</h2>
          <p>{book.description}</p>
        </div>

        <div className="book-comments">
          <h2>Comments ({comments.length})</h2>

          <div className="comment-form">
            <h3>Leave a Comment</h3>
            <form onSubmit={handleCommentSubmit}>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your thoughts about this book..."
                rows={4}
                required
              />
              <button type="submit" className="submit-comment-btn">
                Post Comment
              </button>
            </form>
          </div>

          <div className="comments-list">
            {comments.map((comment) => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <div className="comment-user">
                    <img
                      src={comment.userAvatar}
                      alt={comment.userName}
                      className="user-avatar"
                    />
                    <span className="user-name">{comment.userName}</span>
                  </div>
                  <div className="comment-date">
                    {formatDate(comment.date)}
                  </div>
                </div>

                <div className="comment-content">{comment.content}</div>

                <div className="comment-actions">
                  <button
                    className="comment-like-btn"
                    onClick={() => handleCommentLike(comment.id)}
                  >
                    {comment.likes}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showPaymentModal && (
        <div className="payment-modal-overlay">
          <div className="payment-modal">
            <div className="payment-modal-header">
              <h2>Complete Your Purchase</h2>
              <button
                className="close-modal"
                onClick={() => setShowPaymentModal(false)}
              >
                ×
              </button>
            </div>

            <div className="payment-modal-content">
              <div className="book-summary">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="book-cover-small"
                />
                <div className="book-info-small">
                  <h3>{book.title}</h3>
                  <p>by {book.author}</p>
                  <p className="book-price">${book.price.toFixed(2)}</p>
                </div>
              </div>

              <div className="payment-methods">
                <h3>Select Payment Method</h3>
                <div className="payment-options">
                  {["Credit Card", "PayPal", "Apple Pay", "Google Pay"].map(
                    (method) => (
                      <div
                        key={method}
                        className={`payment-option ${
                          selectedPaymentMethod === method ? "selected" : ""
                        }`}
                        onClick={() => handlePaymentMethodSelect(method)}
                      >
                        <div className="payment-icon">
                          {method === "Credit Card"
                            ? "Credit Card"
                            : method === "PayPal"
                            ? "PayPal"
                            : method === "Apple Pay"
                            ? "Apple Pay"
                            : "Google Pay"}
                        </div>
                        <div className="payment-name">{method}</div>
                      </div>
                    )
                  )}
                </div>
              </div>

              {selectedPaymentMethod === "Credit Card" && (
                <div className="credit-card-form">
                  <div className="form-group">
                    <label>Card Number</label>
                    <input type="text" placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input type="text" placeholder="MM/YY" />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input type="text" placeholder="123" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Cardholder Name</label>
                    <input type="text" placeholder="John Doe" />
                  </div>
                </div>
              )}

              {selectedPaymentMethod === "PayPal" && (
                <div className="paypal-form">
                  <p>You will be redirected to PayPal.</p>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                  />
                </div>
              )}

              {["Apple Pay", "Google Pay"].includes(selectedPaymentMethod) && (
                <div className={`${selectedPaymentMethod.toLowerCase()}-form`}>
                  <p>Complete with {selectedPaymentMethod}.</p>
                </div>
              )}
            </div>

            <div className="payment-modal-footer">
              <button
                className="cancel-payment"
                onClick={() => setShowPaymentModal(false)}
              >
                Cancel
              </button>
              <button className="submit-payment" onClick={handlePaymentSubmit}>
                Pay ${book.price.toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookDetail;