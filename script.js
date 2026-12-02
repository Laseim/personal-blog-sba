let posts = [];

let editingPostId = null;


const form = document.getElementById("postForm");

const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");

const titleError = document.getElementById("titleError");
const contentError = document.getElementById("contentError");

const postsContainer = document.getElementById("postsContainer");


function loadPosts() {
    const savedPosts = localStorage.getItem("blogPosts");

    if (savedPosts) {
        try {
            posts = JSON.parse(savedPosts);

            // Make sure the saved data is an array
            if (!Array.isArray(posts)) {
                posts = [];
            }
        } catch (error) {
            console.error("Unable to load saved posts:", error);
            posts = [];
        }
    }

    renderPosts();
}


function savePosts() {
    localStorage.setItem("blogPosts", JSON.stringify(posts));
}

function renderPosts() {

    postsContainer.innerHTML = "";

    if (posts.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No blog posts yet. Create your first post!";
        postsContainer.appendChild(message);
        return;
    }

    posts.forEach(function(post) {

        const article = document.createElement("article");
        article.classList.add("blog-card");

        
        const postTitle = document.createElement("h3");
        postTitle.textContent = post.title;

       
        const postContent = document.createElement("p");
        postContent.textContent = post.content;

        const postDate = document.createElement("small");
        postDate.textContent = new Date(post.timestamp).toLocaleString();

        
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.dataset.action = "edit";
        editButton.dataset.id = post.id;

        
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = post.id;

        article.appendChild(postTitle);
        article.appendChild(postContent);
        article.appendChild(postDate);
        article.appendChild(editButton);
        article.appendChild(deleteButton);

        
        postsContainer.appendChild(article);
    });
}


function validateForm() {

    let isValid = true;

    
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    titleError.textContent = "";
    contentError.textContent = "";

    if (title === "") {
        titleError.textContent = "Please enter a post title.";
        isValid = false;
    }

    if (content === "") {
        contentError.textContent = "Please enter your blog post content.";
        isValid = false;
    }

    return isValid;
}


form.addEventListener("submit", function(event) {

    
    event.preventDefault();

    // Validate the form
    if (!validateForm()) {
        return;
    }

    
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    
    if (editingPostId !== null) {

        
        const postToEdit = posts.find(function(post) {
            return post.id === editingPostId;
        });

        if (postToEdit) {
            
            postToEdit.title = title;
            postToEdit.content = content;
        }

       
        editingPostId = null;

        form.querySelector('button[type="submit"]').textContent = "Publish Post";

    } else {

        const newPost = {
            id: Date.now().toString(),
            title: title,
            content: content,
            timestamp: Date.now()
        };

        
        posts.push(newPost);
    }


    savePosts();

    renderPosts();

    
    form.reset();

    titleError.textContent = "";
    contentError.textContent = "";
});


postsContainer.addEventListener("click", function(event) {

    // Check whether an Edit or Delete button was clicked
    const button = event.target.closest("button[data-action]");

    if (!button || !postsContainer.contains(button)) {
        return;
    }

    
    const postId = button.dataset.id;

    
    const action = button.dataset.action;



    if (action === "delete") {

      
        posts = posts.filter(function(post) {
            return post.id !== postId;
        });

        
        savePosts();

        
        renderPosts();
    }



    if (action === "edit") {

        
        const postToEdit = posts.find(function(post) {
            return post.id === postId;
        });

        if (postToEdit) {

            
            titleInput.value = postToEdit.title;
            contentInput.value = postToEdit.content;

            
            editingPostId = postId;

            
            form.querySelector('button[type="submit"]').textContent = "Update Post";

            m
            form.scrollIntoView({ behavior: "smooth" });

            
            titleInput.focus();
        }
    }
});

loadPosts();