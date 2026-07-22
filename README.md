# 📂 File Organizer using Node.js

## 📖 Overview

This project is a simple **Node.js File Organizer** that automatically organizes files into folders based on their file extensions.

For example:

Before:
```
project/
│── image.png
│── document.pdf
│── script.js
│── notes.txt
```

After:
```
project/
│── png/
│   └── image.png
│
│── pdf/
│   └── document.pdf
│
│── js/
│   └── script.js
│
│── txt/
│   └── notes.txt
```

---

## 🚀 Features

- Reads all files from a specified directory.
- Detects the extension of every file.
- Creates a folder for each file extension (if it doesn't already exist).
- Moves files into their corresponding extension folders.
- Uses asynchronous file system operations for better performance.

---

## 🛠️ Technologies Used

- Node.js
- JavaScript (ES Modules)
- File System (`fs/promises`)
- File System Sync (`fs`)
- Path Module

---

## 📁 Project Structure

```
project/
│── organizer.js
│── README.md
```

After execution:

```
project/
│── js/
│── pdf/
│── txt/
│── png/
│── organizer.js
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/file-organizer.git
```

### 2. Navigate to the project

```bash
cd file-organizer
```

### 3. Make sure Node.js is installed

Check your Node.js version:

```bash
node -v
```

---

## ▶️ Usage

Update the directory path in the code:

```javascript
const base = "d:\\web dev course\\express";
```

Run the program:

```bash
node organizer.js
```

The program will organize all files inside the specified folder.

---

## 💻 Code Workflow

1. Read all files from the target directory.
2. Loop through every file.
3. Extract the file extension.
4. Check whether a folder with that extension already exists.
5. If the folder exists:
   - Move the file into it.
6. Otherwise:
   - Create the folder.
   - (The current implementation does **not** move the first file immediately after creating the folder.)

---

## 📌 Example

Input directory:

```
hello.txt
resume.pdf
photo.jpg
script.js
```

Output directory:

```
txt/
    hello.txt

pdf/
    resume.pdf

jpg/
    photo.jpg

js/
    script.js
```

---

## ⚠️ Limitations

- The first file for a newly created extension folder is **not moved** because the code only creates the folder in the `else` block.
- Files without extensions are not handled.
- Hidden files may not work as expected.
- Existing folders are skipped.

---

## 🔧 Suggested Improvement

Move the file immediately after creating the folder:

```javascript
else {
    await fs.mkdir(path.join(base, ext));
    await fs.rename(
        path.join(base, item),
        path.join(base, ext, item)
    );
}
```

This ensures every file is organized correctly during the first execution.

---

## 📚 Concepts Demonstrated

- ES Modules
- Async/Await
- File System Operations
- Directory Traversal
- Path Handling
- Conditional Folder Creation
- File Renaming and Moving

---

## 📄 License

This project is open source and available under the MIT License.
