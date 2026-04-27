let currentUser = localStorage.getItem("currentUser") || null;

function login() {
  const name = document.getElementById("username").value.trim();
  if(name === "") {
    alert("Enter your name!");
    return;
  }

  currentUser = name;
  localStorage.setItem("currentUser", currentUser);
  loadApp();
}

function logout() {
  currentUser = null;
  localStorage.removeItem("currentUser");
  location.reload();
}

function loadApp() {
  if(currentUser) {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("mainApp").classList.remove("hidden");
    showFeed();
  }
}

async function createPost() {
  const text = document.getElementById("postText").value.trim();
  const img = document.getElementById("postImg").value.trim();

  if(text === "") {
    alert("Write something!");
    return;
  }

  await db.collection("posts").add({
    user: currentUser,
    text: text,
    img: img,
    likes: 0,
    comments: [],
    createdAt: new Date()
  });

  document.getElementById("postText").value = "";
  document.getElementById("postImg").value = "";

  showFeed();
}

async function likePost(postId) {
  const postRef = db.collection("posts").doc(postId);
  const postDoc = await postRef.get();

  if(postDoc.exists) {
    let likes = postDoc.data().likes || 0;
    likes += 1;
    await postRef.update({ likes: likes });
    showFeed();
  }
}

async function addComment(postId) {
  const commentText = prompt("Write your comment:");
  if(commentText === null || commentText.trim() === "") return;

  const postRef = db.collection("posts").doc(postId);
  const postDoc = await postRef.get();

  if(postDoc.exists) {
    let comments = postDoc.data().comments || [];
    comments.push({ user: currentUser, text: commentText });
    await postRef.update({ comments: comments });
    showFeed();
  }
}

async function showFeed() {
  const feed = document.getElementById("feed");
  feed.innerHTML = "<p>Loading...</p>";

  const snapshot = await db.collection("posts").orderBy("createdAt", "desc").get();

  feed.innerHTML = "";

  if(snapshot.empty) {
    feed.innerHTML = "<p>No posts yet.</p>";
    return;
  }

  snapshot.forEach(doc => {
    const post = doc.data();

    let commentsHTML = "";
    (post.comments || []).forEach(c => {
      commentsHTML += `<div class="commentBox"><b>${c.user}:</b> ${c.text}</div>`;
    });

    feed.innerHTML += `
      <div class="post">
        <p class="name">${post.user}</p>
        <p>${post.text}</p>

        ${post.img ? `<img src="${post.img}">` : ""}

        <p>👍 Likes: ${post.likes || 0}</p>

        <button class="likeBtn" onclick="likePost('${doc.id}')">Like</button>
        <button class="commentBtn" onclick="addComment('${doc.id}')">Comment</button>

        <div style="margin-top:10px;">
          ${commentsHTML}
        </div>
      </div>
    `;
  });
}

loadApp();