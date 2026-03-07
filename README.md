# Photo and Video Sync Repository

This repository is for syncing photos and videos.

## How to use

1.  Add your photos and videos to this directory.
2.  Run the `sync.sh` script to add, commit, and push your files to a remote repository.

## Large File Storage (LFS)

Photos and videos can be large. Git is not designed to handle large files efficiently. It is highly recommended to use [Git LFS](https://git-lfs.github.com/) to manage large files in this repository.

To use Git LFS:
1.  Install Git LFS on your system.
2.  Run `git lfs install` in this repository.
3.  Track file types you want to store with LFS, for example: `git lfs track "*.jpg" "*.png" "*.mp4"`.
4.  Make sure `.gitattributes` is tracked in Git.
