import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './BookDetail.css';

const BookDetail = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();
  
  // Book data state
  const [book, setBook] = useState(null);
  
  // Comments state
  const [comments, setComments] = useState([]);
  
  // New comment state
  const [newComment, setNewComment] = useState('');
  
  // Loading state
  const [loading, setLoading] = useState(true);
  
  // Payment modal state
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  
  // Selected payment method state
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  
  // Mock data for demonstration (in a real app, this would come from an API)
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      // Mock book data (same as before)
      const mockBook = {
        id: bookId,
        title: bookId === '1' ? 'Harry Potter and the Philosopher\'s Stone' : 
              bookId === '2' ? 'Nineteen Eighty-Four' : 'The Great Gatsby',
        author: bookId === '1' ? 'J.K. Rowling' : 
                bookId === '2' ? 'George Orwell' : 'F. Scott Fitzgerald',
        publishDate: bookId === '1' ? '1997-06-26' : 
                     bookId === '2' ? '1949-06-08' : '1925-04-10',
        coverImage: `https://picsum.photos/seed/book${bookId}/300/450.jpg`,
        description: bookId === '1' ? 
          'Harry Potter has no idea how famous he is. That\'s because he\'s being raised by his miserable aunt and uncle who are terrified Harry will learn that he\'s really a wizard, just as his parents were. But everything changes when Harry is summoned to attend an infamous school for wizards, and he begins to discover some clues about his illustrious birthright.' :
          bookId === '2' ? 
          'Winston Smith toes the Party line, rewriting history to satisfy the demands of the Ministry of Truth. With each lie he writes, Winston grows to hate the Party that seeks power for its own sake and persecutes those who dare to commit thoughtcrimes. But as he starts to think for himself, Winston can\'t escape the fact that Big Brother is always watching...' :
          'The story of the mysteriously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan, of lavish parties on Long Island at a time when The New York Times noted "gin was the national drink and sex the national obsession," it is an exquisitely crafted tale of America in the 1920s.',
        price: bookId === '1' ? 12.99 : bookId === '2' ? 9.99 : 8.99,
        likes: bookId === '1' ? 2450000 : bookId === '2' ? 1800000 : 950000,
        rating: bookId === '1' ? 4.7 : bookId === '2' ? 4.8 : 4.5,
        categories: bookId === '1' ? ['Fantasy', 'Young Adult', 'Adventure'] : 
                   bookId === '2' ? ['Dystopian', 'Science Fiction', 'Political Fiction'] : 
                   ['Classic', 'Fiction', 'Tragedy'],
        isbn: bookId === '1' ? '978-0-439-70818-8' : 
               bookId === '2' ? '978-0-452-28423-4' : '978-0-7432-7356-5',
        pageCount: bookId === '1' ? 320 : bookId === '2' ? 328 : 180,
        language: 'English',
        popularityRank: bookId === '1' ? 1 : bookId === '2' ? 3 : 7
      };
      
      // Mock comments data (same as before)
      const mockComments = bookId === '1' ? [
        {
          id: '101',
          userName: 'BookLover42',
          userAvatar: 'https://picsum.photos/seed/user1/40/40.jpg',
          content: 'This book changed my life! The magical world J.K. Rowling created is absolutely incredible.',
          date: '2023-05-15',
          likes: 245
        },
        {
          id: '102',
          userName: 'FantasyFan',
          userAvatar: 'https://picsum.photos/seed/user2/40/40.jpg',
          content: 'I\'ve read this book so many times and it never gets old. Harry, Ron, and Hermione are the best trio!',
          date: '2023-04-22',
          likes: 187
        },
        {
          id: '103',
          userName: 'MuggleReader',
          userAvatar: 'https://picsum.photos/seed/user3/40/40.jpg',
          content: 'Even as an adult, I find myself completely immersed in the world of Hogwarts. A timeless classic!',
          date: '2023-03-10',
          likes: 156
        }
      ] : bookId === '2' ? [
        {
          id: '201',
          userName: 'PoliticalJunkie',
          userAvatar: 'https://picsum.photos/seed/user4/40/40.jpg',
          content: 'Orwell\'s vision of a dystopian future is more relevant today than ever. A must-read for everyone.',
          date: '2023-06-18',
          likes: 312
        },
        {
          id: '202',
          userName: 'HistoryBuff',
          userAvatar: 'https://picsum.photos/seed/user5/40/40.jpg',
          content: 'The concepts of Newspeak and Doublethink are fascinating and terrifying. This book will make you question everything.',
          date: '2023-05-30',
          likes: 278
        }
      ] : [
        {
          id: '301',
          userName: 'ClassicEnthusiast',
          userAvatar: 'https://picsum.photos/seed/user6/40/40.jpg',
          content: 'Fitzgerald\'s prose is absolutely beautiful. The American Dream has never been portrayed so poignantly.',
          date: '2023-07-02',
          likes: 198
        },
        {
          id: '302',
          userName: 'LitStudent',
          userAvatar: 'https://picsum.photos/seed/user7/40/40.jpg',
          content: 'The symbolism in this novel is incredible. Every time I read it, I discover something new.',
          date: '2023-06-15',
          likes: 165
        }
      ];
      
      setBook(mockBook);
      setComments(mockComments);
      setLoading(false);
    }, 800); // Simulate network delay
  }, [bookId]);
  
  // Format numbers with commas
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };
  
  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  // Handle like button click
  const handleLike = () => {
    if (book) {
      setBook({
        ...book,
        likes: book.likes + 1
      });
    }
  };
  
  // Handle comment submission
  const handleCommentSubmit = (e) => {
    e.preventDefault();
    
    if (newComment.trim() === '') return;
    
    const comment = {
      id: `new-${Date.now()}`,
      userName: 'CurrentUser', // In a real app, this would be the logged-in user
      userAvatar: 'https://picsum.photos/seed/currentuser/40/40.jpg',
      content: newComment,
      date: new Date().toISOString().split('T')[0],
      likes: 0
    };
    
    setComments([comment, ...comments]);
    setNewComment('');
    
    // Update comment count in book
    if (book) {
      setBook({
        ...book,
        comments: book.comments + 1
      });
    }
  };
  
  // Handle comment like
  const handleCommentLike = (commentId) => {
    setComments(comments.map(comment => {
      if (comment.id === commentId) {
        return {
          ...comment,
          likes: comment.likes + 1
        };
      }
      return comment;
    }));
  };
  
  // Handle buy button click
  const handleBuy = () => {
    setShowPaymentModal(true);
  };
  
  // Handle payment method selection
  const handlePaymentMethodSelect = (method) => {
    setSelectedPaymentMethod(method);
  };
  
  // Handle payment submission
  const handlePaymentSubmit = () => {
    if (!selectedPaymentMethod) {
      alert('Please select a payment method');
      return;
    }
    
    // In a real app, this would process the payment
    alert(`Processing payment for ${book.title} using ${selectedPaymentMethod}...`);
    setShowPaymentModal(false);
    setSelectedPaymentMethod('');
  };
  
  // Handle back button
  const handleBack = () => {
    navigate(-1);
  };
  
  if (loading) {
    return (
      <div className="book-detail-container page-container">
        <div className="loading-spinner">Loading book details...</div>
      </div>
    );
  }
  
  if (!book) {
    return (
      <div className="book-detail-container page-container">
        <div className="error-message">Book not found</div>
      </div>
    );
  }
  
  return (
    <div className="book-detail-container page-container">
      <div className="book-detail-card">
        <button className="back-button" onClick={handleBack}>
          &larr; Back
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
                <span className="meta-value">{formatDate(book.publishDate)}</span>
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
              {book.categories.map(category => (
                <span key={category} className="category-tag">{category}</span>
              ))}
            </div>
            
            <div className="book-stats">
              <div className="stat-item">
                <span className="stat-value">{formatNumber(book.likes)}</span>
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
                &hearts; Like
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
            {comments.map(comment => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <div className="comment-user">
                    <img src={comment.userAvatar} alt={comment.userName} className="user-avatar" />
                    <span className="user-name">{comment.userName}</span>
                  </div>
                  <div className="comment-date">{formatDate(comment.date)}</div>
                </div>
                
                <div className="comment-content">
                  {comment.content}
                </div>
                
                <div className="comment-actions">
                  <button 
                    className="comment-like-btn"
                    onClick={() => handleCommentLike(comment.id)}
                  >
                    &hearts; {comment.likes}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="payment-modal-overlay">
          <div className="payment-modal">
            <div className="payment-modal-header">
              <h2>Complete Your Purchase</h2>
              <button className="close-modal" onClick={() => setShowPaymentModal(false)}>
                &times;
              </button>
            </div>
            
            <div className="payment-modal-content">
              <div className="book-summary">
                <img src={book.coverImage} alt={book.title} className="book-cover-small" />
                <div className="book-info-small">
                  <h3>{book.title}</h3>
                  <p>by {book.author}</p>
                  <p className="book-price">${book.price.toFixed(2)}</p>
                </div>
              </div>
              
              <div className="payment-methods">
                <h3>Select Payment Method</h3>
                <div className="payment-options">
                  <div 
                    className={`payment-option ${selectedPaymentMethod === 'Credit Card' ? 'selected' : ''}`}
                    onClick={() => handlePaymentMethodSelect('Credit Card')}
                  >
                    <div className="payment-icon">💳</div>
                    <div className="payment-name">Credit Card</div>
                  </div>
                  
                  <div 
                    className={`payment-option ${selectedPaymentMethod === 'PayPal' ? 'selected' : ''}`}
                    onClick={() => handlePaymentMethodSelect('PayPal')}
                  >
                    <div className="payment-icon">🅿️</div>
                    <div className="payment-name">PayPal</div>
                  </div>
                  
                  <div 
                    className={`payment-option ${selectedPaymentMethod === 'Apple Pay' ? 'selected' : ''}`}
                    onClick={() => handlePaymentMethodSelect('Apple Pay')}
                  >
                    <div className="payment-icon">🍎</div>
                    <div className="payment-name">Apple Pay</div>
                  </div>
                  
                  <div 
                    className={`payment-option ${selectedPaymentMethod === 'Google Pay' ? 'selected' : ''}`}
                    onClick={() => handlePaymentMethodSelect('Google Pay')}
                  >
                    <div className="payment-icon">🔍</div>
                    <div className="payment-name">Google Pay</div>
                  </div>
                </div>
              </div>
              
              {/* Payment method specific forms */}
              {selectedPaymentMethod === 'Credit Card' && (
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
              
              {selectedPaymentMethod === 'PayPal' && (
                <div className="paypal-form">
                  <div className="payment-info">
                    <p>You will be redirected to PayPal to complete your purchase.</p>
                    <div className="paypal-preview">
                      <div className="paypal-logo">🅿️ PayPal</div>
                      <div className="payment-amount">${book.price.toFixed(2)}</div>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>PayPal Email</label>
                    <input type="email" placeholder="your.email@example.com" />
                  </div>
                </div>
              )}
              
              {selectedPaymentMethod === 'Apple Pay' && (
                <div className="apple-pay-form">
                  <div className="payment-info">
                    <p>Complete your purchase with Apple Pay.</p>
                    <div className="apple-pay-preview">
                      <div className="apple-pay-logo">🍎 Apple Pay</div>
                      <div className="payment-amount">${book.price.toFixed(2)}</div>
                    </div>
                  </div>
                  <div className="apple-pay-instructions">
                    <p>After clicking "Pay Now", use Touch ID or Face ID to confirm your payment.</p>
                  </div>
                </div>
              )}
              
              {selectedPaymentMethod === 'Google Pay' && (
                <div className="google-pay-form">
                  <div className="payment-info">
                    <p>Complete your purchase with Google Pay.</p>
                    <div className="google-pay-preview">
                      <div className="google-pay-logo">🔍 Google Pay</div>
                      <div className="payment-amount">${book.price.toFixed(2)}</div>
                    </div>
                  </div>
                  <div className="google-pay-instructions">
                    <p>After clicking "Pay Now", confirm your payment with your Google account.</p>
                  </div>
                </div>
              )}
            </div>
            
            <div className="payment-modal-footer">
              <button className="cancel-payment" onClick={() => setShowPaymentModal(false)}>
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
