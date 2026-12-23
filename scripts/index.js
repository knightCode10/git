 const listfather =document.getElementById('contentsList'),
           contents=[
          'START GIT',
          'WORK AREA',
          'LOCAL REPO',
          'CREATE REMOTE REPO',
          'SEND TO REMOTE',
          'CREATE BRANCH',
          'MERGE MAIN & BRANCH',
          'DELETE BRANCH',
          'CLONE AN EXISTING REPO',
          'UNDO IN WORKING AREA',
          'CHANGE FILE NAME',
          'DELETE FILE BY FORCE'
          ];
      contents.forEach((item)=>{
           let list=document.createElement('li');
               list.textContent=item;
               listfather.appendChild(list);
      });
 
     const gitfather =document.getElementById('gitList');
     const gittxt=[
          'To start git',
          'To send to working area',
          'To send to local repo',
          'To link to remote repo',
          'To send to remote repo',
          'To create branch',
          'To merge branch to main',
          'To delete branch locally',
          'To clone an existing repo',
          'To undo work in working area',
          'To change file name',
          'To force delete file'
          ];

    const gitcode=[
          'git init',
          'git add',
          'git commit -m "msg"',
          'git remote add origin https://github.com/knightCode10/git.git',
          'git push origin main',
          'git switch -c branch-name',
          'git merge branch-name',
          'git push origin --delete branch-name',
          'git clone URL',
          'git restore filename',
          'git mv oldname newname',
          'git rm -f filename'
          ];

           gittxt.forEach((item,index)=>{
           let list=document.createElement('li'),
               txtSpan=document.createElement('span'),
               codeSpan=document.createElement('span');
               txtSpan.className='code';
               codeSpan.className='value';
               gitfather.appendChild(list);
               list.appendChild(txtSpan);
               txtSpan.textContent=item;
               codeSpan.textContent=gitcode[index];
               if(codeSpan.textContent==='git clone URL') codeSpan.title='git clone https://github.com/knightCode10/code';
               list.appendChild(codeSpan);
           });
 
      const items = document.querySelectorAll('.code');
      items.forEach((el) => {     
         el.addEventListener('click',()=>{
            el.classList.add('coder');
            setTimeout(()=>{el.classList.remove('coder')},5000);
         });
      });
