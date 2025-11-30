// Global Variables
let currentUser = null;
let posts = [];
let imageData = null;

// Login Function
function login() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (username && password) {
        currentUser = {
            username: username,
            avatar: username.charAt(0).toUpperCase()
        };

        // Hide login, show app
        document.getElementById('loginSection').classList.remove('active');
        document.getElementById('appSection').classList.add('active');
        
        // Update profile info
        document.getElementById('profileUsername').textContent = username;
        document.getElementById('profileAvatar').textContent = currentUser.avatar;

        // Add welcome post
        posts.push({
            id: 1,
            author: 'Admin',
            avatar: 'A',
            content: 'Selamat datang di Tiyar Jamet! 🎉 Mulai berbagi momen Anda dengan teman-teman.',
            likes: 5,
            liked: false,
            timestamp: 'Baru saja',
            image: null
        });

        renderPosts();
    } else {
        alert('Mohon isi username dan password');
    }
}

// Logout Function
function logout() {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        currentUser = null;
        posts = [];
        imageData = null;
        
        // Reset form
        document.getElementById('loginUsername').value = '';
        document.getElementById('loginPassword').value = '';
        document.getElementById('postContent').value = '';
        
        // Show login, hide app
        document.getElementById('appSection').classList.remove('active');
        document.getElementById('loginSection').classList.add('active');
    }
}

// Tab Navigation
function showTab(tab) {
    const tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(t => t.classList.remove('active'));

    if (tab === 'home') {
        document.getElementById('homeTab').style.display = 'block';
        document.getElementById('profileTab').style.display = 'none';
        tabs[0].classList.add('active');
    } else if (tab === 'profile') {
        document.getElementById('homeTab').style.display = 'none';
        document.getElementById('profileTab').style.display = 'block';
        tabs[1].classList.add('active');
        updatePostCount();
    }
}

// Image Preview
function previewImage() {
    const file = document.getElementById('postImage').files[0];
    
    if (file) {
        // Check file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('Ukuran file terlalu besar! Maksimal 5MB');
            document.getElementById('postImage').value = '';
            return;
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            imageData = e.target.result;
            document.getElementById('previewImg').src = imageData;
            document.getElementById('imagePreview').style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

// Remove Image
function removeImage() {
    imageData = null;
    document.getElementById('postImage').value = '';
    document.getElementById('imagePreview').style.display = 'none';
}

// Create Post
function createPost() {
    const content = document.getElementById('postContent').value.trim();

    if (content || imageData) {
        const newPost = {
            id: posts.length + 1,
            author: currentUser.username,
            avatar: currentUser.avatar,
            content: content,
            likes: 0,
            liked: false,
            timestamp: getTimestamp(),
            image: imageData
        };

        // Add to beginning of array
        posts.unshift(newPost);
        
        // Clear form
        document.getElementById('postContent').value = '';
        removeImage();
        
        // Re-render posts
        renderPosts();
        
        // Show success message
        showNotification('Post berhasil dipublikasikan! ✅');
    } else {
        alert('Mohon isi konten atau tambahkan foto');
    }
}

// Toggle Like
function toggleLike(postId) {
    const post = posts.find(p => p.id === postId);
    
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        renderPosts();
    }
}

// Render Posts
function renderPosts() {
    const container = document.getElementById('postsContainer');
    container.innerHTML = '';

    if (posts.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #888; padding: 20px;">Belum ada postingan</p>';
        return;
    }

    posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'post';
        postElement.innerHTML = `
            <div class="post-header">
                <div class="post-avatar">${post.avatar}</div>
                <div class="post-info">
                    <h3>${post.author}</h3>
                    <span>${post.timestamp}</span>
                </div>
            </div>
            ${post.content ? `<div class="post-content">${escapeHtml(post.content)}</div>` : ''}
            ${post.image ? `<img src="${post.image}" class="post-image" alt="Post image">` : ''}
            <div class="post-actions">
                <button class="action-btn ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})">
                    ❤️ ${post.likes}
                </button>
                <button class="action-btn">
                    💬 Komentar
                </button>
                <button class="action-btn">
                    🔗 Bagikan
                </button>
            </div>
        `;
        container.appendChild(postElement);
    });
}

// Update Post Count in Profile
function updatePostCount() {
    const userPosts = posts.filter(p => p.author === currentUser.username);
    document.getElementById('postCount').textContent = userPosts.length;
}

// Get Timestamp
function getTimestamp() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `Baru saja`;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('SosialKu berhasil dimuat! 🚀');
    
    // Allow Enter key to login
    document.getElementById('loginPassword').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            login();
        }
    });
    
    // Allow Enter key to post (with Shift+Enter for new line)
    document.getElementById('postContent').addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            createPost();
        }
    });
});