        // ===================================================================
        // 第一阶段存储层（目前用 localStorage，第二阶段只需替换这两个函数连云端）
        // ===================================================================
        const STORAGE_KEY_COMMENTS = "cybersafe_comments_v1";

        function loadComments() {
            return JSON.parse(localStorage.getItem(STORAGE_KEY_COMMENTS)) || [];
        }

        function saveComment(newComment) {
            const list = loadComments();
            list.unshift(newComment);
            localStorage.setItem(STORAGE_KEY_COMMENTS, JSON.stringify(list));
        }

        // ===================================================================
        // 界面渲染与按钮事件
        // ===================================================================
        function renderComments() {
            const list = loadComments();
            const container = document.getElementById("commentList");
            document.getElementById("commentCount").textContent = list.length;

            if (list.length === 0) {
                container.innerHTML = '<p style="color:#cbd5e1; font-size:15px; margin:0;">No comments yet. Be the first to share your thoughts!</p>';
                return;
            }

            container.innerHTML = list.map(item => `
                <div class="comment-item">
                    <div class="comment-item-header">
                        <strong>Student Comment</strong>
                        <span>${item.time}</span>
                    </div>
                    <p class="comment-item-text">${item.text}</p>
                </div>
            `).join("");
        }

        document.getElementById("submitCommentBtn").addEventListener("click", () => {
            const textInput = document.getElementById("commentText");
            const text = textInput.value.trim();

            if (!text) {
                alert("Please enter a comment before posting!");
                return;
            }

            saveComment({
                text: text,
                time: new Date().toLocaleString()
            });

            textInput.value = "";
            renderComments();
        });

        // 页面打开时立即加载已有评论
        renderComments();