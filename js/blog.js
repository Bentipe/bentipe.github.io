// Blog post index
// This file will be automatically generated when you add posts
// You can also manually edit it if needed

const blogPosts = [
    {
        slug: "ejemplo-post",
        title: "Bienvenido a mi Blog",
        date: "2024-11-13",
        excerpt: "Este es un post de ejemplo para demostrar cómo funciona el sistema de blog con markdown.",
        tags: ["bienvenida", "tutorial"]
    }
    // Add more posts here following the same structure
];

// Load and display blog posts
function loadBlogPosts() {
    const container = document.getElementById('blog-posts');
    const emptyState = document.getElementById('empty-state');

    if (blogPosts.length === 0) {
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    // Sort posts by date (newest first)
    const sortedPosts = [...blogPosts].sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
    });

    sortedPosts.forEach(post => {
        const postCard = createPostCard(post);
        container.appendChild(postCard);
    });
}

function createPostCard(post) {
    const card = document.createElement('div');
    card.className = 'blog-card bg-white rounded-xl shadow-md overflow-hidden cursor-pointer';
    card.onclick = () => window.location.href = `post.html?post=${post.slug}`;

    const formattedDate = new Date(post.date).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const tagsHtml = post.tags
        ? post.tags.map(tag => `
            <span class="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                ${tag}
            </span>
        `).join('')
        : '';

    card.innerHTML = `
        <div class="p-6">
            <div class="text-purple-600 text-sm font-semibold mb-2">
                <i class="far fa-calendar mr-1"></i> ${formattedDate}
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3 hover:text-purple-600 transition">
                ${post.title}
            </h3>
            <p class="text-gray-600 mb-4">
                ${post.excerpt || 'Lee más...'}
            </p>
            <div class="flex flex-wrap gap-2 mb-4">
                ${tagsHtml}
            </div>
            <div class="text-purple-600 font-semibold hover:text-purple-800 transition">
                Leer más <i class="fas fa-arrow-right ml-1"></i>
            </div>
        </div>
    `;

    return card;
}

// Load posts when page loads
document.addEventListener('DOMContentLoaded', loadBlogPosts);
