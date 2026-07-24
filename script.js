const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const typingIndicator = document.getElementById('typing');


function appendMessage(text, sender) {
    const div = document.createElement('div');
    div.className = `msg ${sender}`;
    div.innerText = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function parseJSONSafe(response) {
    const text = await response.text();
    if (!text) {
        return {};
    }
    try { 
        return JSON.parse(text);
    } catch (error) {
        throw new Error('Server returned invalid JSON.');
    }
}

async function handleSend() {
    const message = userInput.value.trim();
    if (!message) return;
    appendMessage(message, 'user');
    userInput.value = '';
    typingIndicator.style.display = 'block';

    try {
        const response = await fetch('/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: message })
        });
        const data = await parseJSONSafe(response);
                
        typingIndicator.style.display = 'none';
        appendMessage(data.response || 'Sorry, I could not understand the server response.', 'bot');
                // NO speak() function here - text only for bot.
    } catch (error) {
        typingIndicator.style.display = 'none';
        appendMessage("Error: Cannot connect to AKTU Server.", "bot");
            }
        }

function startVoiceRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert("Voice not supported in this browser.");
        return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
            
    recognition.onstart = () => { userInput.placeholder = "Listening..."; };
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        userInput.value = transcript;
        handleSend();
    };
    recognition.onend = () => { userInput.placeholder = "Ask about results, exams, or fees..."; };
    recognition.start();
}

userInput.addEventListener("keypress", (e) => { if (e.key === "Enter") handleSend(); });




// VARIABLES
let mode = "";
let course = "";
let year = "";

// DATA
const data = {

    "B.Tech": {
        "1st Year": {
            "DS": {
                "Syllabus": ["CN-unit-1.pdf" , "SE-unit 2.pdf"],
                "PYQs": []
            },
            "CSE": {
                "Syllabus": [],
                "PYQs": []
            },
             "Mechanical": {
                "Syllabus": [],
                "PYQs": []
            },
             "Civil": {
                "Syllabus": [],
                "PYQs": []
            },
             "Electrical": {
                "Syllabus": [],
                "PYQs": []
            },
             "E.C.E": {
                "Syllabus": [],
                "PYQs": []
            },
             "IT": {
                "Syllabus": [],
                "PYQs": []
            },
             "A.I": {
                "Syllabus": [],
                "PYQs": []
            },
             "M.E": {
                "Syllabus": [],
                "PYQs": []
            }
        },
        "2nd Year": {
            "DS": {
                "Syllabus": [],
                "PYQs": []
            },
            "CSE": {
                "Syllabus": [],
                "PYQs": []
            },
             "Mechanical": {
                "Syllabus": [],
                "PYQs": []
            },
             "Civil": {
                "Syllabus": [],
                "PYQs": []
            },
             "Electrical": {
                "Syllabus": [],
                "PYQs": []
            },
             "E.C.E": {
                "Syllabus": [],
                "PYQs": []
            },
             "IT": {
                "Syllabus": [],
                "PYQs": []
            },
             "A.I": {
                "Syllabus": [],
                "PYQs": []
            },
             "M.E": {
                "Syllabus": [],
                "PYQs": []
            }
        },
        "3rd Year": {

            "DS": {
                "Syllabus": [],
                "PYQs": []
            },
            "CSE": {
                "Syllabus": [],
                "PYQs": []
            },
             "Mechanical": {
                "Syllabus": [],
                "PYQs": []
            },
             "Civil": {
                "Syllabus": [],
                "PYQs": []
            },
             "Electrical": {
                "Syllabus": [],
                "PYQs": []
            },
             "E.C.E": {
                "Syllabus": [],
                "PYQs": []
            },
             "IT": {
                "Syllabus": [],
                "PYQs": []
            },
             "A.I": {
                "Syllabus": [],
                "PYQs": []
            },
             "M.E": {
                "Syllabus": [],
                "PYQs": []
            }

        },
        "4th Year": {
            "DS": {
                "Syllabus": [],
                "PYQs": []
            },
            "CSE": {
                "Syllabus": [],
                "PYQs": []
            },
             "Mechanical": {
                "Syllabus": [],
                "PYQs": []
            },
             "Civil": {
                "Syllabus": [],
                "PYQs": []
            },
             "Electrical": {
                "Syllabus": [],
                "PYQs": []
            },
             "E.C.E": {
                "Syllabus": [],
                "PYQs": []
            },
             "IT": {
                "Syllabus": [],
                "PYQs": []
            },
             "A.I": {
                "Syllabus": [],
                "PYQs": []
            },
             "M.E": {
                "Syllabus": [],
                "PYQs": []
            }

        }
    },

    "M.Tech": {
        "1st Year": {
            "CSE": {
                "Syllabus": [],
                "PYQs": []
            },
            "ME":{
                "Syllabus": [],
                "PYQs": [] 
            },
            "ECE": {
                "Syllabus": [],
                "PYQs": []
            },
            "SE": {
                "Syllabus": [],
                "PYQs": []
            }

        },

        "2nd Year": {
            "CSE": {
                "Syllabus": [],
                "PYQs": []
            },
            "ME":{
                "Syllabus": [],
                "PYQs": [] 
            },
            "ECE": {
                "Syllabus": [],
                "PYQs": []
            },
            "SE": {
                "Syllabus": [],
                "PYQs": []
            }

        }
    },

    "Diploma": {
        "1st Year": {
            "Civil": {
                "Syllabus": [],
                "PYQs": []
            },
            "ME": {
                "Syllabus": [],
                "PYQs": []
            },
            "ECE": {
                "Syllabus": [],
                "PYQs": []
            },
            "EE": {
                "Syllabus": [],
                "PYQs": []
            },
            "CSE": {
                "Syllabus": [],
                "PYQs": []
            }
        },
        "2nd Year": {
            "Civil": {
                "Syllabus": [],
                "PYQs": []
            },
            "ME": {
                "Syllabus": [],
                "PYQs": []
            },
            "ECE": {
                "Syllabus": [],
                "PYQs": []
            },
            "EE": {
                "Syllabus": [],
                "PYQs": []
            },
            "CSE": {
                "Syllabus": [],
                "PYQs": []
            }
        },
        "3rd Year": {
            "Civil": {
                "Syllabus": [],
                "PYQs": []
            },
            "ME": {
                "Syllabus": [],
                "PYQs": []
            },
            "ECE": {
                "Syllabus": [],
                "PYQs": []
            },
            "EE": {
                "Syllabus": [],
                "PYQs": []
            },
            "CSE": {
                "Syllabus": [],
                "PYQs": []
            }
        }
    },
    "BCA": {
        "1st Year": {
            
                "Syllabus": [],
                "PYQs": []
        },
        "2nd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        },
        "3rd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        },
        "4th Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        }
    },
    "B.Pharm": {
        "1st Year": {
            
                "Syllabus": [],
                "PYQs": []
        },
        "2nd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        },
        "3rd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        },
        "4th Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        }
    },
    "D.Pharm": {
        "1st Year": {
            
                "Syllabus": [],
                "PYQs": []
        },
        "2nd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        }
    },
    "M.Pharm": {
        "1st Year": {
            
                "Syllabus": [],
                "PYQs": []
        },
        "2nd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        }
    },
    "BAMS": {
        "1st Year": {
            
                "Syllabus": [],
                "PYQs": []
        },
        "2nd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        },
        "3rd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        },
        "4th Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        }
    },
    "BBA": {
        "1st Year": {
            
                "Syllabus": [],
                "PYQs": []
        },
        "2nd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        },
        "3rd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        },
        "4th Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        }
    },
    "MBA": {
        "1st Year": {
            
                "Syllabus": [],
                "PYQs": []
        },
        "2nd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        }
    },
    "B.Com / B.Com(Hons)": {
        "1st Year": {
            
                "Syllabus": [],
                "PYQs": []
        },
        "2nd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        },
        "3rd Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        },
        "4th Year": {
            
                "Syllabus": [],
                "PYQs": []
            
        }
    }
};

// MODE
function selectMode(m) {
    mode = m;
    document.getElementById("course-title").innerText = `${m} - Select Course`;
    show("course-list");
}

function makeButton(text, onClick) {
    const btn = document.createElement("button");
    btn.innerText = text;
    btn.onclick = onClick;
    return btn;
}

function renderButtons(containerId, items, handler) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";
    items.forEach(item => container.appendChild(makeButton(item, () => handler(item))));
}

function showYears(c) {
    course = c;
    renderButtons("years", Object.keys(data[c]), showBranches);
    show("year-list");
}

function showBranches(y) {
    year = y;
    renderButtons("branches", Object.keys(data[course][y]), showFiles);
    show("branch-list");
}

function getStaticFiles(courseValue, yearValue, branchValue, modeValue) {
    if (modeValue === 'All') {
        const modes = ['Syllabus', 'PYQs'];
        const allFiles = [];
        modes.forEach(modeName => {
            const files = data[courseValue]?.[yearValue]?.[branchValue]?.[modeName] || [];
            files.forEach(file => allFiles.push({ originalName: file, storedName: file }));
        });
        return allFiles;
    }

    const files = data[courseValue]?.[yearValue]?.[branchValue]?.[modeValue] || [];
    return files.map(file => ({ originalName: file, storedName: file }));
}

function show(id) {
    document.querySelectorAll(".academic-portal > div").forEach(div => {
        if (!div.classList.contains("main-header2")) {
            div.classList.add("hidden");
        }
    });
    document.getElementById(id).classList.remove("hidden");
}

function openTab(event, tabId) {
    const normalizedTabId = tabId === 'achievment' ? 'achievement' : tabId;

    document.querySelectorAll('.sub-nav .nav-item').forEach(item => item.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));

    const navItem = document.getElementById('nav-' + normalizedTabId);
    if (navItem) navItem.classList.add('active');

    const targetTab = document.getElementById(normalizedTabId);
    if (targetTab) targetTab.classList.add('active');

    if (normalizedTabId === 'home') {
        history.replaceState(null, '', window.location.pathname);
    } else {
        history.replaceState(null, '', window.location.pathname + '#' + normalizedTabId);
    }
}

function backToCourses() { show("course-list"); }
function backToYears() { show("year-list"); }
function backToBranches() { show("branch-list"); }

let selectedBranch = "";

async function fetchAcademicFiles(course, year, branch, mode) {
    const params = new URLSearchParams({ course, year, branch, mode });
    const response = await fetch(`/academic-files?${params}`);
    if (!response.ok) {
        const body = await response.text();
        throw new Error(body || 'Could not load academic files.');
    }
    const data = await parseJSONSafe(response);
    return data.files || [];
}

async function showFiles(branch) {
    selectedBranch = branch;
    const list = document.getElementById("file-links");
    list.innerHTML = `<li>Loading files...</li>`;
    const activeMode = mode === 'All' ? '' : mode;
    const title = `${course} - ${year} - ${branch} (${mode || 'All'})`;
    document.getElementById("course-name-title").innerText = title;

    try {
        const uploadedFiles = await fetchAcademicFiles(course, year, branch, activeMode);
        const staticFiles = getStaticFiles(course, year, branch, mode);
        const combinedFiles = [...staticFiles, ...uploadedFiles];

        list.innerHTML = "";
        if (!combinedFiles.length) {
            list.innerHTML = `<li>No uploaded files available for ${title}.</li>`;
        } else {
            combinedFiles.forEach(file => {
                const fileUrl = "pdf/" + encodeURIComponent(file.storedName);
                const li = document.createElement("li");
                li.className = "file-card";
                li.innerHTML = `
                    <div class="file-info">
                        <span class="file-name">${file.originalName}</span>
                        <div>
                            <a class="download-link" href="${fileUrl}" target="_blank" rel="noopener">Open</a>
                            <a class="download-link" download="${file.originalName}" href="${fileUrl}">Download</a>
                            ${file.storedName === file.originalName ? '' : `<button class="delete-btn" type="button" onclick="deleteResource('${file.storedName}')">Delete</button>`}
                        </div>
                    </div>
                `;
                list.appendChild(li);
            });
        }
        show("notes-list");
    } catch (error) {
        list.innerHTML = `<li>Error loading files. Please refresh.</li>`;
        console.error(error);
    }
}

function updateUploadYears() {
    const courseSelect = document.getElementById("upload-course");
    const yearSelect = document.getElementById("upload-year");
    const branchSelect = document.getElementById("upload-branch");
    const selectedCourse = courseSelect.value;
    yearSelect.innerHTML = "";
    branchSelect.innerHTML = "";
    if (!selectedCourse || !data[selectedCourse]) return;

    Object.keys(data[selectedCourse]).forEach(year => {
        const option = document.createElement("option");
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    });
    updateUploadBranches();
}

function updateUploadBranches() {
    const courseSelect = document.getElementById("upload-course");
    const yearSelect = document.getElementById("upload-year");
    const branchSelect = document.getElementById("upload-branch");
    const selectedCourse = courseSelect.value;
    const selectedYear = yearSelect.value;
    branchSelect.innerHTML = "";
    if (!selectedCourse || !selectedYear || !data[selectedCourse]?.[selectedYear]) return;

    Object.keys(data[selectedCourse][selectedYear]).forEach(branch => {
        const option = document.createElement("option");
        option.value = branch;
        option.textContent = branch;
        branchSelect.appendChild(option);
    });
}

function initUploadControls() {
    const courseSelect = document.getElementById("upload-course");
    const yearSelect = document.getElementById("upload-year");
    const branchSelect = document.getElementById("upload-branch");

    Object.keys(data).forEach(courseName => {
        const option = document.createElement("option");
        option.value = courseName;
        option.textContent = courseName;
        courseSelect.appendChild(option);
    });

    courseSelect.onchange = updateUploadYears;
    yearSelect.onchange = updateUploadBranches;
    updateUploadYears();
}

async function uploadResource(event) {
    event.preventDefault();
    const form = document.getElementById("upload-form");
    const messageElement = document.getElementById("upload-message");
    const fileInput = document.getElementById("upload-file");
    const modeSelect = document.getElementById("upload-mode");
    const courseSelect = document.getElementById("upload-course");
    const yearSelect = document.getElementById("upload-year");
    const branchSelect = document.getElementById("upload-branch");

    messageElement.classList.remove("error-message");
    messageElement.textContent = "";

    if (!fileInput.files.length) {
        messageElement.classList.add("error-message");
        messageElement.textContent = "Please choose a file before uploading.";
        return;
    }

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);
    formData.append("mode", modeSelect.value);
    formData.append("course", courseSelect.value);
    formData.append("year", yearSelect.value);
    formData.append("branch", branchSelect.value);

    try {
        const response = await fetch('/upload-resource', {
            method: 'POST',
            body: formData
        });

        const result = await parseJSONSafe(response);
        if (!response.ok) {
            throw new Error(result.error || 'Upload failed.');
        }

        messageElement.textContent = 'Upload successful. You can now open or delete the file below.';
        fileInput.value = "";
        if (course === courseSelect.value && year === yearSelect.value && selectedBranch === branchSelect.value && mode === modeSelect.value) {
            showFiles(selectedBranch);
        }
    } catch (error) {
        messageElement.classList.add("error-message");
        messageElement.textContent = error.message;
        console.error(error);
    }
}

async function deleteResource(storedName) {
    if (!confirm('Delete this file permanently?')) return;
    try {
        const response = await fetch(`/delete-resource?storedName=${encodeURIComponent(storedName)}`, {
            method: 'DELETE'
        });
        const data = await parseJSONSafe(response);
        if (!response.ok) {
            throw new Error(data.error || 'Could not delete file.');
        }
        if (selectedBranch) {
            showFiles(selectedBranch);
        }
    } catch (error) {
        alert(error.message);
        console.error(error);
    }
}

    // JavaScript for the Back to Top functionality
    function setupBackToTop() {
        const backToTopButton = document.getElementById("backToTop");
        if (!backToTopButton) return;
        backToTopButton.addEventListener("click", function() {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

window.addEventListener('DOMContentLoaded', function() {
    setupBackToTop();
    const hash = window.location.hash.replace('#', '');
    const validTabs = ['home', 'memory', 'ai', 'academic', 'achievement', 'achievment'];
    if (validTabs.includes(hash)) {
        const normalizedHash = hash === 'achievment' ? 'achievement' : hash;
        const tabNav = document.getElementById('nav-' + normalizedHash);
        if (tabNav) tabNav.click();
    }
    initUploadControls();
});






document.querySelectorAll(".view-btn").forEach(button => {
    button.onclick = function () {
        document.getElementById("modal").style.display = "block";
    };
});

document.getElementById("closeBtn").onclick = function () {
    document.getElementById("modal").style.display = "none";
};

function toggleTheme() {
    document.body.classList.toggle("dark");
}

document.getElementById("searchInput").addEventListener("keyup", function () {
    let filter = this.value.toLowerCase();
    let rows = document.querySelectorAll("#circularTable tbody tr");

    rows.forEach(row => {
        let text = row.innerText.toLowerCase();
        row.style.display = text.includes(filter) ? "" : "none";
    });
});

setInterval(() => {
    console.log("Checking new circular updates...");
}, 5000);

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

setInterval(() => {
    document.querySelector(".notification-box").classList.toggle("pulse");
}, 3000);

console.log("College Circular System Loaded");




