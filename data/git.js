add('git','mudah','Git dasar','Upload project ke GitHub.',`
git init
git add .
git commit -m "pesan"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
git status
git log --oneline
`);
add('git','sedang','Branch dan merge','Alur kerja tim.',`
git checkout -b fitur-login
git add . && git commit -m "tambah login"
git checkout main
git pull origin main
git merge fitur-login
git branch -d fitur-login
git stash        # simpan perubahan sementara
git stash pop
`);
add('git','susah','Batalkan perubahan dan terminal Linux','Hati-hati dengan --hard.',`
git restore file.php          # buang perubahan yang belum di-add
git restore --staged file.php # batal add
git reset --soft HEAD~1       # batal commit, perubahan tetap ada
git revert <id-commit>        # commit pembalik (aman untuk tim)
# git reset --hard HEAD~1     # HAPUS commit beserta perubahan

ls -la
cd folder && pwd
mkdir baru && touch a.php
cp a.php b.php
mv b.php c.php
grep -rn "kata" .
chmod 755 folder
`);
