const WHATSAPP_NUMBER = "947XXXXXXXX"; // Replace with your business WhatsApp number before using

const starterCourses = [
    {
        id: 1,
        title: "AI Content Masterclass",
        slug: "ai-content-masterclass",
        category: "AI & Content",
        description: "Learn how to use ChatGPT for website content, business captions, product descriptions, blogs, and digital marketing.",
        price: 4500,
        thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
        status: "active",
        videos: [
            {
                id: 101,
                title: "Lesson 01 - Introduction",
                description: "Course overview and learning path.",
                videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                sortOrder: 1
            },
            {
                id: 102,
                title: "Lesson 02 - Practical Guide",
                description: "Step-by-step practical training lesson.",
                videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                sortOrder: 2
            }
        ]
    },
    {
        id: 2,
        title: "Digital Marketing Starter Kit",
        slug: "digital-marketing-starter-kit",
        category: "Digital Marketing",
        description: "A practical starter course for small businesses, students, and freelancers who want to promote online.",
        price: 3000,
        thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        status: "active",
        videos: [
            {
                id: 201,
                title: "Lesson 01 - Marketing Basics",
                description: "Understand digital marketing foundations.",
                videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                sortOrder: 1
            }
        ]
    },
    {
        id: 3,
        title: "Website Business Guide",
        slug: "website-business-guide",
        category: "Web Business",
        description: "Learn how to plan, price, and sell websites and small business systems professionally.",
        price: 5500,
        thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
        status: "active",
        videos: [
            {
                id: 301,
                title: "Lesson 01 - Website Business Plan",
                description: "How to start selling websites for clients.",
                videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                sortOrder: 1
            }
        ]
    }
];

const starterUsers = [
    {
        id: 1,
        name: "E Earn Hub Admin",
        email: "admin@example.com",
        password: "ChangeMe123",
        role: "admin",
        status: "active",
        createdAt: new Date().toLocaleString()
    },
    {
        id: 2,
        name: "Demo Customer",
        email: "customer@example.com",
        password: "ChangeMe123",
        role: "customer",
        status: "active",
        createdAt: new Date().toLocaleString()
    }
];

function initStorage() {
    if (!localStorage.getItem("eeh_courses")) {
        localStorage.setItem("eeh_courses", JSON.stringify(starterCourses));
    }

    if (!localStorage.getItem("eeh_users")) {
        localStorage.setItem("eeh_users", JSON.stringify(starterUsers));
    }

    if (!localStorage.getItem("eeh_requests")) {
        localStorage.setItem("eeh_requests", JSON.stringify([]));
    }

    if (!localStorage.getItem("eeh_purchases")) {
        localStorage.setItem("eeh_purchases", JSON.stringify([]));
    }
}

function getCourses() {
    return JSON.parse(localStorage.getItem("eeh_courses") || "[]");
}

function saveCourses(courses) {
    localStorage.setItem("eeh_courses", JSON.stringify(courses));
}

function getUsers() {
    return JSON.parse(localStorage.getItem("eeh_users") || "[]");
}

function saveUsers(users) {
    localStorage.setItem("eeh_users", JSON.stringify(users));
}

function getRequests() {
    return JSON.parse(localStorage.getItem("eeh_requests") || "[]");
}

function saveRequests(requests) {
    localStorage.setItem("eeh_requests", JSON.stringify(requests));
}

function getPurchases() {
    return JSON.parse(localStorage.getItem("eeh_purchases") || "[]");
}

function savePurchases(purchases) {
    localStorage.setItem("eeh_purchases", JSON.stringify(purchases));
}

function currentUser() {
    const id = Number(localStorage.getItem("eeh_current_user_id") || 0);
    if (!id) return null;
    return getUsers().find(user => user.id === id && user.status === "active") || null;
}

function money(amount) {
    return "LKR " + Number(amount || 0).toLocaleString("en-LK", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>'"]/g, tag => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;"
    }[tag]));
}

function setRoute(hash) {
    location.hash = hash;
}

function toggleMenu() {
    document.getElementById("mainNav").classList.toggle("active");
}

function logout() {
    localStorage.removeItem("eeh_current_user_id");
    render();
    setRoute("home");
}

function isAdmin() {
    const user = currentUser();
    return user && user.role === "admin";
}

function hasCourseAccess(userId, courseId) {
    const user = currentUser();
    if (user && user.role === "admin") return true;

    return getPurchases().some(purchase =>
        purchase.userId === userId &&
        purchase.courseId === courseId &&
        purchase.status === "approved"
    );
}

function latestRequestStatus(userId, courseId) {
    const requests = getRequests()
        .filter(request => request.userId === userId && request.courseId === courseId)
        .sort((a, b) => b.id - a.id);

    return requests[0]?.status || null;
}

function updateNav() {
    const user = currentUser();
    document.querySelectorAll("[data-auth-link]").forEach(el => el.classList.toggle("hidden", !user));
    document.querySelectorAll("[data-admin-link]").forEach(el => el.classList.toggle("hidden", !isAdmin()));
    document.getElementById("logoutBtn").classList.toggle("hidden", !user);
    document.getElementById("loginBtn").classList.toggle("hidden", !!user);
}

function render() {
    updateNav();
    const route = (location.hash || "#home").replace("#", "");
    const [page, param] = route.split("/");

    const routes = {
        home: renderHome,
        courses: renderCourses,
        course: () => renderCourse(Number(param)),
        login: renderLogin,
        register: renderRegister,
        dashboard: renderDashboard,
        admin: renderAdmin,
        adminCourses: renderAdminCourses,
        adminCourseForm: () => renderAdminCourseForm(Number(param || 0)),
        adminVideos: renderAdminVideos,
        adminRequests: renderAdminRequests,
        adminUsers: renderAdminUsers,
        adminReports: renderAdminReports
    };

    (routes[page] || renderHome)();
    document.getElementById("mainNav").classList.remove("active");
}

function renderHome() {
    const courses = getCourses().filter(course => course.status === "active").slice(0, 3);

    document.getElementById("app").innerHTML = `
        <section class="hero">
            <div class="hero-content">
                <span class="pill">No-XAMPP Working Demo</span>
                <h1>Learn smart, earn better, and grow online.</h1>
                <p>
                    E Earn Hub is a modern online course and community platform for digital skills,
                    AI content creation, marketing, website business, and online earning guidance.
                </p>
                <div class="hero-actions">
                    <a class="btn btn-primary" href="#courses">View Courses</a>
                    <a class="btn btn-dark" href="#register">Create Account</a>
                </div>
            </div>

            <div class="hero-card">
                <h3>Platform Features</h3>
                <div class="stats-grid">
                    <div class="stat-box">
                        <strong>Admin</strong>
                        <span>Course & video management</span>
                    </div>
                    <div class="stat-box">
                        <strong>Customer</strong>
                        <span>Register and request access</span>
                    </div>
                    <div class="stat-box">
                        <strong>WhatsApp</strong>
                        <span>Manual payment request</span>
                    </div>
                    <div class="stat-box">
                        <strong>Browser</strong>
                        <span>Demo data storage</span>
                    </div>
                </div>
            </div>
        </section>

        <section class="section container">
            <div class="section-head">
                <div>
                    <span class="pill light">Popular Courses</span>
                    <h2>Start learning today</h2>
                </div>
                <p>Customers request access through WhatsApp. Admin approves from the admin panel.</p>
            </div>

            <div class="course-grid">
                ${courses.map(courseCard).join("")}
            </div>
        </section>

        <section class="section container">
            <div class="card">
                <span class="pill light">Important</span>
                <h2 style="font-size:2.4rem;letter-spacing:-.05em;line-height:1;margin-top:10px;">This opens without XAMPP</h2>
                <p style="color:var(--muted);margin-top:12px;">
                    This version works by double-clicking index.html. It is best for client demo and testing.
                    For real paid video security, use the PHP/MySQL version on hosting.
                </p>
            </div>
        </section>
    `;
}

function courseCard(course) {
    return `
        <article class="course-card">
            <img src="${escapeHTML(course.thumbnail)}" alt="${escapeHTML(course.title)}">
            <div class="course-body">
                <span class="pill light">${escapeHTML(course.category)}</span>
                <h3>${escapeHTML(course.title)}</h3>
                <p>${escapeHTML(course.description)}</p>
                <div class="course-meta">
                    <span class="price">${money(course.price)}</span>
                    <a class="btn btn-small" href="#course/${course.id}">View</a>
                </div>
            </div>
        </article>
    `;
}

function renderCourses() {
    const courses = getCourses().filter(course => course.status === "active");

    document.getElementById("app").innerHTML = `
        <section class="section container">
            <div class="section-head">
                <div>
                    <span class="pill light">All Courses</span>
                    <h2>Choose your course</h2>
                </div>
                <p>Full videos unlock only after admin approval.</p>
            </div>

            <div class="course-grid">
                ${courses.map(courseCard).join("") || `<div class="card">No courses available.</div>`}
            </div>
        </section>
    `;
}

function renderCourse(id) {
    const course = getCourses().find(item => item.id === id && item.status === "active");
    const user = currentUser();

    if (!course) {
        document.getElementById("app").innerHTML = `<section class="section container"><div class="card">Course not found.</div></section>`;
        return;
    }

    const hasAccess = user ? hasCourseAccess(user.id, course.id) : false;
    const status = user ? latestRequestStatus(user.id, course.id) : null;

    document.getElementById("app").innerHTML = `
        <main class="container course-detail">
            <section>
                <div class="card course-hero">
                    <img src="${escapeHTML(course.thumbnail)}" alt="${escapeHTML(course.title)}">
                    <div class="course-hero-content">
                        <span class="pill light">${escapeHTML(course.category)}</span>
                        <h1>${escapeHTML(course.title)}</h1>
                        <p>${escapeHTML(course.description)}</p>
                    </div>
                </div>

                <div class="section-head" style="margin-top: 30px;">
                    <div>
                        <span class="pill light">Course Videos</span>
                        <h2>Lessons</h2>
                    </div>
                </div>

                ${
                    hasAccess
                    ? `<div class="video-list">
                        ${(course.videos || []).sort((a,b) => a.sortOrder - b.sortOrder).map(video => `
                            <article class="video-card">
                                <h3>${escapeHTML(video.title)}</h3>
                                <p>${escapeHTML(video.description)}</p>
                                <iframe class="video-frame" src="${escapeHTML(video.videoUrl)}" allowfullscreen></iframe>
                            </article>
                        `).join("") || `
                            <div class="locked-box">
                                <div class="lock">🎥</div>
                                <h3>No videos added yet</h3>
                                <p>Admin can add videos from the admin panel.</p>
                            </div>
                        `}
                    </div>`
                    : `<div class="locked-box">
                        <div class="lock">🔒</div>
                        <h3>Videos are locked</h3>
                        <p>Buy this course and send payment confirmation on WhatsApp. Admin will approve access after checking.</p>
                    </div>`
                }
            </section>

            <aside class="card buy-box">
                <span class="pill ${hasAccess ? "success" : (status === "pending" ? "pending" : "light")}">
                    ${hasAccess ? "Unlocked" : (status === "pending" ? "Pending Approval" : "Locked")}
                </span>

                <h2>${money(course.price)}</h2>
                <p style="color:var(--muted); margin: 12px 0 20px;">
                    Access includes all videos under this course after approval.
                </p>

                ${
                    hasAccess
                    ? `<a class="btn btn-green btn-full" href="#course/${course.id}">Watch Now</a>`
                    : !user
                    ? `<a class="btn btn-primary btn-full" href="#login">Login to Buy</a>
                       <a class="btn btn-outline btn-full" style="margin-top:10px;" href="#register">Create Account</a>`
                    : `<button class="btn btn-primary btn-full" onclick="requestAccess(${course.id})">Request Access on WhatsApp</button>
                       <p style="font-size:.9rem;color:var(--muted);margin-top:12px;">
                           This saves your request and opens WhatsApp with a ready message.
                       </p>`
                }
            </aside>
        </main>
    `;
}

function requestAccess(courseId) {
    const user = currentUser();
    const course = getCourses().find(item => item.id === courseId);

    if (!user || !course) return;

    const requests = getRequests();
    const activePending = requests.some(request =>
        request.userId === user.id &&
        request.courseId === course.id &&
        request.status === "pending"
    );

    if (!activePending && !hasCourseAccess(user.id, course.id)) {
        requests.push({
            id: Date.now(),
            userId: user.id,
            courseId: course.id,
            status: "pending",
            requestedAt: new Date().toLocaleString(),
            reviewedAt: ""
        });
        saveRequests(requests);
    }

    const message = [
        "Hello E Earn Hub,",
        "",
        "I want to buy this course.",
        "",
        "Course Name: " + course.title,
        "Price: " + money(course.price),
        "My Name: " + user.name,
        "My Email: " + user.email,
        "",
        "Please send me the payment details. After payment I will send the slip screenshot here."
    ].join("\n");

    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank");
    renderCourse(courseId);
}

function renderLogin() {
    document.getElementById("app").innerHTML = `
        <main class="auth-wrap">
            <form class="auth-card" onsubmit="login(event)">
                <span class="pill light">Welcome Back</span>
                <h1>Login</h1>
                <p>Access your purchased courses or admin panel.</p>

                <div class="alert info">
                    Public GitHub demo version. Use your own test accounts or check README for optional local demo credentials.
                </div>

                <div id="loginError"></div>

                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="loginEmail" required placeholder="your@email.com">
                </div>

                <div class="form-group">
                    <label>Password</label>
                    <input type="password" id="loginPassword" required placeholder="Enter password">
                </div>

                <div class="form-group">
                    <button class="btn btn-primary btn-full" type="submit">Login</button>
                </div>

                <p style="margin-top:14px;">No account? <a style="color:var(--primary);font-weight:900;" href="#register">Create account</a></p>
            </form>
        </main>
    `;
}

function login(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const user = getUsers().find(item =>
        item.email.toLowerCase() === email &&
        item.password === password
    );

    if (!user) {
        document.getElementById("loginError").innerHTML = `<div class="alert error">Invalid email or password.</div>`;
        return;
    }

    if (user.status !== "active") {
        document.getElementById("loginError").innerHTML = `<div class="alert error">Your account is blocked. Contact admin.</div>`;
        return;
    }

    localStorage.setItem("eeh_current_user_id", String(user.id));
    updateNav();
    setRoute(user.role === "admin" ? "admin" : "dashboard");
}

function renderRegister() {
    document.getElementById("app").innerHTML = `
        <main class="auth-wrap">
            <form class="auth-card" onsubmit="register(event)">
                <span class="pill light">Join E Earn Hub</span>
                <h1>Create Account</h1>
                <p>Create your customer account to request course access.</p>

                <div id="registerMessage"></div>

                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" id="regName" required placeholder="Enter your name">
                </div>

                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="regEmail" required placeholder="your@email.com">
                </div>

                <div class="form-group">
                    <label>Password</label>
                    <input type="password" id="regPassword" required placeholder="Minimum 6 characters">
                </div>

                <div class="form-group">
                    <button class="btn btn-primary btn-full" type="submit">Register</button>
                </div>

                <p style="margin-top:14px;">Already have an account? <a style="color:var(--primary);font-weight:900;" href="#login">Login</a></p>
            </form>
        </main>
    `;
}

function register(event) {
    event.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;

    if (name.length < 3) {
        document.getElementById("registerMessage").innerHTML = `<div class="alert error">Name must be at least 3 characters.</div>`;
        return;
    }

    if (password.length < 6) {
        document.getElementById("registerMessage").innerHTML = `<div class="alert error">Password must be at least 6 characters.</div>`;
        return;
    }

    const users = getUsers();

    if (users.some(user => user.email.toLowerCase() === email)) {
        document.getElementById("registerMessage").innerHTML = `<div class="alert error">This email is already registered.</div>`;
        return;
    }

    const user = {
        id: Date.now(),
        name,
        email,
        password,
        role: "customer",
        status: "active",
        createdAt: new Date().toLocaleString()
    };

    users.push(user);
    saveUsers(users);

    document.getElementById("registerMessage").innerHTML = `<div class="alert success">Account created. You can login now.</div>`;
    event.target.reset();
}

function requireLoginPage() {
    const user = currentUser();
    if (!user) {
        setRoute("login");
        return null;
    }
    return user;
}

function requireAdminPage() {
    const user = currentUser();
    if (!user || user.role !== "admin") {
        setRoute("login");
        return null;
    }
    return user;
}

function renderDashboard() {
    const user = requireLoginPage();
    if (!user) return;

    const purchases = getPurchases().filter(purchase => purchase.userId === user.id && purchase.status === "approved");
    const courses = getCourses();
    const myCourses = purchases.map(purchase => courses.find(course => course.id === purchase.courseId)).filter(Boolean);
    const myRequests = getRequests().filter(request => request.userId === user.id).sort((a,b) => b.id - a.id);

    document.getElementById("app").innerHTML = `
        <main class="container dashboard-grid">
            <aside class="sidebar card">
                <a class="active" href="#dashboard">My Dashboard</a>
                <a href="#courses">Browse Courses</a>
                <button onclick="logout()">Logout</button>
            </aside>

            <section>
                <div class="section-head">
                    <div>
                        <span class="pill light">Customer Dashboard</span>
                        <h2>Hello, ${escapeHTML(user.name)}</h2>
                    </div>
                </div>

                <div class="card" style="margin-bottom:22px;">
                    <h2>My Unlocked Courses</h2>
                    ${
                        myCourses.length
                        ? `<div class="course-grid" style="margin-top:20px;">${myCourses.map(course => `
                            <article class="course-card">
                                <img src="${escapeHTML(course.thumbnail)}" alt="${escapeHTML(course.title)}">
                                <div class="course-body">
                                    <h3>${escapeHTML(course.title)}</h3>
                                    <p>${escapeHTML(course.description)}</p>
                                    <div class="course-meta">
                                        <span class="pill success">Unlocked</span>
                                        <a class="btn btn-small" href="#course/${course.id}">Watch</a>
                                    </div>
                                </div>
                            </article>
                        `).join("")}</div>`
                        : `<div class="locked-box">
                            <div class="lock">🔒</div>
                            <h3>No unlocked courses yet</h3>
                            <p>Request access from a course page and send payment confirmation on WhatsApp.</p>
                            <a class="btn btn-primary" style="margin-top:14px;" href="#courses">Browse Courses</a>
                        </div>`
                    }
                </div>

                <div class="card table-wrap">
                    <h2>My Payment Requests</h2>
                    <table class="table" style="margin-top:18px;">
                        <thead>
                            <tr>
                                <th>Course</th>
                                <th>Price</th>
                                <th>Status</th>
                                <th>Requested</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${
                                myRequests.length
                                ? myRequests.map(request => {
                                    const course = courses.find(c => c.id === request.courseId);
                                    return `
                                        <tr>
                                            <td>${escapeHTML(course?.title || "Deleted Course")}</td>
                                            <td>${money(course?.price || 0)}</td>
                                            <td><span class="pill ${request.status === "approved" ? "success" : (request.status === "rejected" ? "danger" : "pending")}">${escapeHTML(request.status)}</span></td>
                                            <td>${escapeHTML(request.requestedAt)}</td>
                                        </tr>
                                    `;
                                }).join("")
                                : `<tr><td colspan="4">No requests yet.</td></tr>`
                            }
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    `;
}

function adminSidebar(active) {
    const items = [
        ["admin", "Dashboard"],
        ["adminCourses", "Courses"],
        ["adminVideos", "Videos"],
        ["adminRequests", "Payment Requests"],
        ["adminUsers", "Customers"],
        ["adminReports", "Reports"]
    ];

    return `
        <aside class="sidebar card">
            ${items.map(([route, label]) => `<a class="${active === route ? "active" : ""}" href="#${route}">${label}</a>`).join("")}
            <a href="#home">View Website</a>
        </aside>
    `;
}

function renderAdmin() {
    const admin = requireAdminPage();
    if (!admin) return;

    const courses = getCourses();
    const users = getUsers().filter(user => user.role === "customer");
    const requests = getRequests();
    const pending = requests.filter(request => request.status === "pending").length;
    const income = getPurchases().filter(p => p.status === "approved").reduce((sum, p) => sum + Number(p.amount), 0);

    document.getElementById("app").innerHTML = `
        <main class="container dashboard-grid">
            ${adminSidebar("admin")}

            <section>
                <div class="section-head">
                    <div>
                        <span class="pill light">Admin Panel</span>
                        <h2>Welcome, ${escapeHTML(admin.name)}</h2>
                    </div>
                </div>

                <div class="admin-stats">
                    <div class="admin-stat">
                        <strong>${courses.length}</strong>
                        <span>Total Courses</span>
                    </div>
                    <div class="admin-stat">
                        <strong>${users.length}</strong>
                        <span>Customers</span>
                    </div>
                    <div class="admin-stat">
                        <strong>${pending}</strong>
                        <span>Pending Requests</span>
                    </div>
                    <div class="admin-stat">
                        <strong>${money(income)}</strong>
                        <span>Total Income</span>
                    </div>
                </div>

                <div class="card">
                    <h2>Admin Tasks</h2>
                    <p style="color:var(--muted);">Add courses, add video links, check WhatsApp payment confirmations, then approve access.</p>
                    <div class="button-row">
                        <a class="btn btn-primary" href="#adminCourses">Manage Courses</a>
                        <a class="btn btn-dark" href="#adminRequests">Approve Payments</a>
                    </div>
                </div>
            </section>
        </main>
    `;
}

function renderAdminCourses() {
    if (!requireAdminPage()) return;
    const courses = getCourses();

    document.getElementById("app").innerHTML = `
        <main class="container dashboard-grid">
            ${adminSidebar("adminCourses")}
            <section>
                <div class="section-head">
                    <div>
                        <span class="pill light">Course Manager</span>
                        <h2>Courses</h2>
                    </div>
                    <a class="btn btn-primary" href="#adminCourseForm/0">Add Course</a>
                </div>

                <div class="card table-wrap">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Course</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Status</th>
                                <th>Videos</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${
                                courses.length
                                ? courses.map(course => `
                                    <tr>
                                        <td><strong>${escapeHTML(course.title)}</strong><br><small>${escapeHTML(course.slug)}</small></td>
                                        <td>${escapeHTML(course.category)}</td>
                                        <td>${money(course.price)}</td>
                                        <td><span class="pill ${course.status === "active" ? "success" : "pending"}">${escapeHTML(course.status)}</span></td>
                                        <td>${(course.videos || []).length}</td>
                                        <td>
                                            <div class="actions">
                                                <a class="btn btn-small" href="#adminCourseForm/${course.id}">Edit</a>
                                                <button class="btn btn-danger btn-small" onclick="deleteCourse(${course.id})">Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                `).join("")
                                : `<tr><td colspan="6">No courses yet.</td></tr>`
                            }
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    `;
}

function renderAdminCourseForm(id) {
    if (!requireAdminPage()) return;

    const course = getCourses().find(item => item.id === id) || {
        id: 0,
        title: "",
        slug: "",
        category: "",
        description: "",
        price: "",
        thumbnail: "",
        status: "active",
        videos: []
    };

    document.getElementById("app").innerHTML = `
        <main class="container dashboard-grid">
            ${adminSidebar("adminCourses")}

            <section>
                <div class="section-head">
                    <div>
                        <span class="pill light">${course.id ? "Edit" : "Create"}</span>
                        <h2>${course.id ? "Edit Course" : "Add Course"}</h2>
                    </div>
                </div>

                <form class="card" onsubmit="saveCourse(event, ${course.id})">
                    <div class="form-group">
                        <label>Course Title</label>
                        <input type="text" id="courseTitle" value="${escapeHTML(course.title)}" required>
                    </div>

                    <div class="form-group">
                        <label>Slug</label>
                        <input type="text" id="courseSlug" value="${escapeHTML(course.slug)}" required placeholder="example-course-name">
                    </div>

                    <div class="form-group">
                        <label>Category</label>
                        <input type="text" id="courseCategory" value="${escapeHTML(course.category)}" placeholder="Digital Marketing">
                    </div>

                    <div class="form-group">
                        <label>Description</label>
                        <textarea id="courseDescription">${escapeHTML(course.description)}</textarea>
                    </div>

                    <div class="form-group">
                        <label>Price</label>
                        <input type="number" step="0.01" id="coursePrice" value="${escapeHTML(course.price)}" required>
                    </div>

                    <div class="form-group">
                        <label>Thumbnail Image URL</label>
                        <input type="url" id="courseThumbnail" value="${escapeHTML(course.thumbnail)}" placeholder="https://...">
                    </div>

                    <div class="form-group">
                        <label>Status</label>
                        <select id="courseStatus">
                            <option value="active" ${course.status === "active" ? "selected" : ""}>Active</option>
                            <option value="draft" ${course.status === "draft" ? "selected" : ""}>Draft</option>
                        </select>
                    </div>

                    <div class="button-row">
                        <button class="btn btn-primary" type="submit">Save Course</button>
                        <a class="btn btn-outline" href="#adminCourses">Cancel</a>
                    </div>
                </form>
            </section>
        </main>
    `;
}

function saveCourse(event, id) {
    event.preventDefault();

    const courses = getCourses();
    const data = {
        id: id || Date.now(),
        title: document.getElementById("courseTitle").value.trim(),
        slug: document.getElementById("courseSlug").value.trim().toLowerCase(),
        category: document.getElementById("courseCategory").value.trim(),
        description: document.getElementById("courseDescription").value.trim(),
        price: Number(document.getElementById("coursePrice").value || 0),
        thumbnail: document.getElementById("courseThumbnail").value.trim(),
        status: document.getElementById("courseStatus").value,
        videos: []
    };

    if (!data.thumbnail) {
        data.thumbnail = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80";
    }

    const duplicateSlug = courses.some(course => course.slug === data.slug && course.id !== id);
    if (duplicateSlug) {
        alert("This slug already exists.");
        return;
    }

    if (id) {
        const index = courses.findIndex(course => course.id === id);
        data.videos = courses[index].videos || [];
        courses[index] = data;
    } else {
        courses.push(data);
    }

    saveCourses(courses);
    setRoute("adminCourses");
}

function deleteCourse(id) {
    if (!confirm("Delete this course and its videos?")) return;

    let courses = getCourses().filter(course => course.id !== id);
    saveCourses(courses);

    let requests = getRequests().filter(request => request.courseId !== id);
    saveRequests(requests);

    let purchases = getPurchases().filter(purchase => purchase.courseId !== id);
    savePurchases(purchases);

    renderAdminCourses();
}

function renderAdminVideos() {
    if (!requireAdminPage()) return;

    const courses = getCourses();
    const allVideos = courses.flatMap(course => (course.videos || []).map(video => ({ ...video, courseId: course.id, courseTitle: course.title })));

    document.getElementById("app").innerHTML = `
        <main class="container dashboard-grid">
            ${adminSidebar("adminVideos")}

            <section>
                <div class="section-head">
                    <div>
                        <span class="pill light">Video Manager</span>
                        <h2>Add Videos</h2>
                    </div>
                </div>

                <form class="card" onsubmit="addVideo(event)" style="margin-bottom:22px;">
                    <div class="form-group">
                        <label>Course</label>
                        <select id="videoCourseId" required>
                            <option value="">Select course</option>
                            ${courses.map(course => `<option value="${course.id}">${escapeHTML(course.title)}</option>`).join("")}
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Video Title</label>
                        <input type="text" id="videoTitle" required>
                    </div>

                    <div class="form-group">
                        <label>Description</label>
                        <textarea id="videoDescription"></textarea>
                    </div>

                    <div class="form-group">
                        <label>Video Embed URL</label>
                        <input type="url" id="videoUrl" required placeholder="https://www.youtube.com/embed/VIDEO_ID">
                        <small style="color:var(--muted);">For YouTube, use embed link format, not normal watch link.</small>
                    </div>

                    <div class="form-group">
                        <label>Sort Order</label>
                        <input type="number" id="videoSortOrder" value="1" required>
                    </div>

                    <div class="form-group">
                        <button class="btn btn-primary" type="submit">Add Video</button>
                    </div>
                </form>

                <div class="card table-wrap">
                    <h2>All Videos</h2>
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Course</th>
                                <th>Video</th>
                                <th>Order</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${
                                allVideos.length
                                ? allVideos.map(video => `
                                    <tr>
                                        <td>${escapeHTML(video.courseTitle)}</td>
                                        <td><strong>${escapeHTML(video.title)}</strong><br><small>${escapeHTML(video.videoUrl)}</small></td>
                                        <td>${Number(video.sortOrder)}</td>
                                        <td><button class="btn btn-danger btn-small" onclick="deleteVideo(${video.courseId}, ${video.id})">Delete</button></td>
                                    </tr>
                                `).join("")
                                : `<tr><td colspan="4">No videos added yet.</td></tr>`
                            }
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    `;
}

function addVideo(event) {
    event.preventDefault();

    const courseId = Number(document.getElementById("videoCourseId").value);
    const courses = getCourses();
    const course = courses.find(item => item.id === courseId);

    if (!course) return;

    course.videos = course.videos || [];
    course.videos.push({
        id: Date.now(),
        title: document.getElementById("videoTitle").value.trim(),
        description: document.getElementById("videoDescription").value.trim(),
        videoUrl: document.getElementById("videoUrl").value.trim(),
        sortOrder: Number(document.getElementById("videoSortOrder").value || 1)
    });

    saveCourses(courses);
    renderAdminVideos();
}

function deleteVideo(courseId, videoId) {
    if (!confirm("Delete this video?")) return;

    const courses = getCourses();
    const course = courses.find(item => item.id === courseId);

    if (course) {
        course.videos = (course.videos || []).filter(video => video.id !== videoId);
        saveCourses(courses);
    }

    renderAdminVideos();
}

function renderAdminRequests() {
    if (!requireAdminPage()) return;

    const users = getUsers();
    const courses = getCourses();
    const requests = getRequests().sort((a,b) => {
        const order = { pending: 1, approved: 2, rejected: 3 };
        return order[a.status] - order[b.status] || b.id - a.id;
    });

    document.getElementById("app").innerHTML = `
        <main class="container dashboard-grid">
            ${adminSidebar("adminRequests")}

            <section>
                <div class="section-head">
                    <div>
                        <span class="pill light">WhatsApp Payments</span>
                        <h2>Payment Requests</h2>
                    </div>
                </div>

                <div class="alert info">
                    Admin must check the customer's WhatsApp payment slip manually. Then click Approve.
                </div>

                <div class="card table-wrap">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Course</th>
                                <th>Price</th>
                                <th>Status</th>
                                <th>Requested</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${
                                requests.length
                                ? requests.map(request => {
                                    const user = users.find(u => u.id === request.userId);
                                    const course = courses.find(c => c.id === request.courseId);
                                    return `
                                        <tr>
                                            <td><strong>${escapeHTML(user?.name || "Unknown")}</strong><br><small>${escapeHTML(user?.email || "")}</small></td>
                                            <td>${escapeHTML(course?.title || "Deleted Course")}</td>
                                            <td>${money(course?.price || 0)}</td>
                                            <td><span class="pill ${request.status === "approved" ? "success" : (request.status === "rejected" ? "danger" : "pending")}">${escapeHTML(request.status)}</span></td>
                                            <td>${escapeHTML(request.requestedAt)}</td>
                                            <td>
                                                ${
                                                    request.status === "pending"
                                                    ? `<div class="actions">
                                                        <button class="btn btn-green btn-small" onclick="approveRequest(${request.id})">Approve</button>
                                                        <button class="btn btn-danger btn-small" onclick="rejectRequest(${request.id})">Reject</button>
                                                    </div>`
                                                    : "-"
                                                }
                                            </td>
                                        </tr>
                                    `;
                                }).join("")
                                : `<tr><td colspan="6">No payment requests yet.</td></tr>`
                            }
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    `;
}

function approveRequest(requestId) {
    const admin = requireAdminPage();
    if (!admin) return;

    const requests = getRequests();
    const request = requests.find(item => item.id === requestId);
    const course = getCourses().find(item => item.id === request.courseId);

    if (!request || !course) return;

    request.status = "approved";
    request.reviewedAt = new Date().toLocaleString();

    const purchases = getPurchases();
    const existingIndex = purchases.findIndex(p =>
        p.userId === request.userId &&
        p.courseId === request.courseId
    );

    const purchase = {
        id: Date.now(),
        userId: request.userId,
        courseId: request.courseId,
        amount: Number(course.price),
        status: "approved",
        approvedBy: admin.id,
        approvedAt: new Date().toLocaleString()
    };

    if (existingIndex >= 0) {
        purchases[existingIndex] = purchase;
    } else {
        purchases.push(purchase);
    }

    saveRequests(requests);
    savePurchases(purchases);
    renderAdminRequests();
}

function rejectRequest(requestId) {
    const requests = getRequests();
    const request = requests.find(item => item.id === requestId);

    if (request) {
        request.status = "rejected";
        request.reviewedAt = new Date().toLocaleString();
        saveRequests(requests);
    }

    renderAdminRequests();
}

function renderAdminUsers() {
    if (!requireAdminPage()) return;

    const users = getUsers().filter(user => user.role === "customer");

    document.getElementById("app").innerHTML = `
        <main class="container dashboard-grid">
            ${adminSidebar("adminUsers")}

            <section>
                <div class="section-head">
                    <div>
                        <span class="pill light">Customer Manager</span>
                        <h2>Customers</h2>
                    </div>
                </div>

                <div class="card table-wrap">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Status</th>
                                <th>Registered</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${
                                users.length
                                ? users.map(user => `
                                    <tr>
                                        <td>${escapeHTML(user.name)}</td>
                                        <td>${escapeHTML(user.email)}</td>
                                        <td><span class="pill ${user.status === "active" ? "success" : "danger"}">${escapeHTML(user.status)}</span></td>
                                        <td>${escapeHTML(user.createdAt)}</td>
                                        <td>
                                            ${
                                                user.status === "active"
                                                ? `<button class="btn btn-danger btn-small" onclick="setUserStatus(${user.id}, 'blocked')">Block</button>`
                                                : `<button class="btn btn-green btn-small" onclick="setUserStatus(${user.id}, 'active')">Unblock</button>`
                                            }
                                        </td>
                                    </tr>
                                `).join("")
                                : `<tr><td colspan="5">No customers yet.</td></tr>`
                            }
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    `;
}

function setUserStatus(userId, status) {
    const users = getUsers();
    const user = users.find(item => item.id === userId);

    if (user) {
        user.status = status;
        saveUsers(users);
    }

    renderAdminUsers();
}

function renderAdminReports() {
    if (!requireAdminPage()) return;

    const purchases = getPurchases().filter(p => p.status === "approved");
    const users = getUsers();
    const courses = getCourses();
    const totalIncome = purchases.reduce((sum, p) => sum + Number(p.amount), 0);

    const reportRows = courses.map(course => {
        const sales = purchases.filter(p => p.courseId === course.id);
        const income = sales.reduce((sum, p) => sum + Number(p.amount), 0);
        return { course, sales: sales.length, income };
    });

    document.getElementById("app").innerHTML = `
        <main class="container dashboard-grid">
            ${adminSidebar("adminReports")}

            <section>
                <div class="section-head">
                    <div>
                        <span class="pill light">Income Reports</span>
                        <h2>Reports</h2>
                    </div>
                </div>

                <div class="admin-stats">
                    <div class="admin-stat">
                        <strong>${money(totalIncome)}</strong>
                        <span>Total Income</span>
                    </div>
                    <div class="admin-stat">
                        <strong>${purchases.length}</strong>
                        <span>Total Sales</span>
                    </div>
                </div>

                <div class="card table-wrap" style="margin-bottom:22px;">
                    <h2>Course Wise Income</h2>
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Course</th>
                                <th>Sales</th>
                                <th>Income</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${reportRows.map(row => `
                                <tr>
                                    <td>${escapeHTML(row.course.title)}</td>
                                    <td>${row.sales}</td>
                                    <td>${money(row.income)}</td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>

                <div class="card table-wrap">
                    <h2>Recent Approved Payments</h2>
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Course</th>
                                <th>Amount</th>
                                <th>Approved</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${
                                purchases.length
                                ? purchases.slice().reverse().map(p => {
                                    const user = users.find(u => u.id === p.userId);
                                    const course = courses.find(c => c.id === p.courseId);
                                    return `
                                        <tr>
                                            <td><strong>${escapeHTML(user?.name || "Unknown")}</strong><br><small>${escapeHTML(user?.email || "")}</small></td>
                                            <td>${escapeHTML(course?.title || "Deleted Course")}</td>
                                            <td>${money(p.amount)}</td>
                                            <td>${escapeHTML(p.approvedAt)}</td>
                                        </tr>
                                    `;
                                }).join("")
                                : `<tr><td colspan="4">No approved payments yet.</td></tr>`
                            }
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    `;
}

initStorage();
window.addEventListener("hashchange", render);
window.addEventListener("load", render);
