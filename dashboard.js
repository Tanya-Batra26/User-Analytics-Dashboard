const USERS_API =
"https://jsonplaceholder.typicode.com/users";

const POSTS_API =
"https://jsonplaceholder.typicode.com/posts";

const COMMENTS_API =
"https://jsonplaceholder.typicode.com/comments";

let usersData = [];

function debounce(fn, delay){

    let timer;

    return (...args)=>{

        clearTimeout(timer);

        timer = setTimeout(()=>{
            fn(...args);
        }, delay);
    };
}

async function fetchWithRetry(url,retries=3){

    for(let i=0;i<retries;i++){

        try{

            const response = await fetch(url);

            if(!response.ok){
                throw new Error("API Failed");
            }

            return await response.json();

        }
        catch(error){

            if(i===retries-1){
                throw error;
            }
        }
    }
}

function addLog(message){

    const logs =
    document.getElementById("logsContainer");

    logs.innerHTML += `
    <div class="log">
        ✅ ${message}
    </div>
    `;
}

function displayUsers(users){

    const container =
    document.getElementById("usersContainer");

    container.innerHTML = "";

    users.forEach(user=>{

        container.innerHTML += `
        <div class="user-row">

            <div>
                <h4>${user.name}</h4>
                <p>${user.email}</p>
            </div>

            <span>
                ${user.company.name}
            </span>

        </div>
        `;
    });
}

function displayPosts(posts){

    const container =
    document.getElementById("postsContainer");

    container.innerHTML = "";

    posts.slice(0,10).forEach(post=>{

        container.innerHTML += `
        <div class="post-row">
            <h4>${post.title}</h4>
            <small>Post ID: ${post.id}</small>
        </div>
        `;
    });
}

function searchUsers(value){

    const filtered =
    usersData.filter(user =>

        user.name
        .toLowerCase()
        .includes(value.toLowerCase())

        ||

        user.email
        .toLowerCase()
        .includes(value.toLowerCase())
    );

    displayUsers(filtered);
}

const debouncedSearch =
debounce(searchUsers,500);

document
.getElementById("searchInput")
.addEventListener("input",(e)=>{

    debouncedSearch(e.target.value);
});

async function loadDashboard(){

    const loading =
    document.getElementById("loading");

    try{

        loading.innerHTML="Loading...";

        document
        .getElementById("logsContainer")
        .innerHTML="";

        const [users,posts,comments] =
        await Promise.all([

            fetchWithRetry(USERS_API),
            fetchWithRetry(POSTS_API),
            fetchWithRetry(COMMENTS_API)

        ]);

        usersData = users;

        document
        .getElementById("totalUsers")
        .textContent = users.length;

        document
        .getElementById("totalPosts")
        .textContent = posts.length;

        document
        .getElementById("totalComments")
        .textContent = comments.length;

        displayUsers(users);

        displayPosts(posts);

        addLog("Users API Loaded");
        addLog("Posts API Loaded");
        addLog("Comments API Loaded");

        createChart();

    }
    catch(error){

        loading.innerHTML =
        "Something went wrong. Please try again.";

        console.log(error);
    }
    finally{

        setTimeout(()=>{

            loading.innerHTML="";

        },1000);
    }
}

document
.getElementById("refreshBtn")
.addEventListener("click",loadDashboard);

function createChart(){

    const chart =
    document.getElementById("apiChart");

    new Chart(chart,{

        type:"line",

        data:{

            labels:[
                "10:15",
                "10:16",
                "10:17",
                "10:18",
                "10:19",
                "10:20"
            ],

            datasets:[
                {
                    label:"Users API",
                    data:[1.2,1.5,2.0,1.7,1.3,1.1],
                    borderColor:"#2f6cf7"
                },
                {
                    label:"Posts API",
                    data:[1.0,1.2,1.6,1.1,1.4,1.2],
                    borderColor:"#24a148"
                },
                {
                    label:"Comments API",
                    data:[1.3,1.4,1.8,1.5,1.4,1.1],
                    borderColor:"#9b51e0"
                }
            ]
        }
    });
}

loadDashboard();