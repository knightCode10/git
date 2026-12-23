const listfather = document.getElementById("contentsList"),
  contents = [
    "START GIT",
    "WORK AREA",
    "LOCAL REPO",
    "CREATE REMOTE REPO",
    "SEND TO REMOTE",
    "CREATE BRANCH",
    "MERGE MAIN & BRANCH",
    "DELETE BRANCH",
    "CLONE AN EXISTING REPO",
    "UNDO IN WORKING AREA",
    "CHANGE FILE NAME",
    "DELETE FILE BY FORCE",
    "UNTRACK FILE WITHOUT DELETING",
    "VIEW GIT STATUS",
    "VIEW GIT LOG",
    "VIEW GIT DIFF",
    "STATUS OF FILES IN WORKING AREA",
    "STATUS OF FILES IN LOCAL REPO",
    "STATUS OF FILES IN REMOTE REPO",
    "RMOVING FILES FROM LOCAL REPO",
    "RMOVING FILES FROM REMOTE REPO",
    "REMOVING UNTRACKED FILES FROM LOCAL REPO",
  ];
contents.forEach((item) => {
  let list = document.createElement("li");
  list.textContent = item;
  listfather.appendChild(list);
});

const gitfather = document.getElementById("gitList");
const gittxt = [
  "To start git",
  "To send to working area",
  "To send to local repo",
  "To link to remote repo",
  "To send to remote repo",
  "To create branch",
  "To merge branch to main",
  "To delete branch locally",
  "To clone an existing repo",
  "To undo work in working area",
  "To change file name",
  "To force delete file",
  "To untrack file without deleting",
  "To view git status",
  "To view git log",
  "To view git diff",
  "To view status of files in working area",
  "To view status of files in local repo",
  "To view status of files in remote repo",
  "To remove files from local repo",
  "To remove files from remote repo",
  "To remove untracked files from local repo",
  

];

const gitcode = [
  "git init",
  "git add",
  'git commit -m "msg"',
  "git remote add origin https://github.com/knightCode10/git.git",
  "git push origin main",
  "git switch -c branch-name",
  "git merge branch-name",
  "git push origin --delete branch-name",
  "git clone URL",
  "git restore filename",
  "git mv oldname newname",
  "git rm -f filename",
  "git rm --cached filename",
  "git status",
  "git log",
  "git diff",
  "git diff --staged",
  "git log --stat",
  "git log origin/main",
  "git rm filename",
  "git push origin --delete filename",
  "git clean -fd"
 
];

gittxt.forEach((item, index) => {
  let list = document.createElement("li"),
    txtSpan = document.createElement("span"),
    codeSpan = document.createElement("span");
  txtSpan.className = "code";
  codeSpan.className = "value";
  gitfather.appendChild(list);
  list.appendChild(txtSpan);
  txtSpan.textContent = item;
  codeSpan.textContent = gitcode[index];
  if (codeSpan.textContent === "git clone URL")
    codeSpan.title = "git clone https://github.com/knightCode10/code";
  list.appendChild(codeSpan);
});

const items = document.querySelectorAll(".code");
items.forEach((el) => {
  el.addEventListener("click", () => {
    el.classList.add("coder");
    setTimeout(() => {
      el.classList.remove("coder");
    }, 5000);
  });
});
