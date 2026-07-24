# 📂 File Organizer using Node.js

## 📖 Overview

This project is a simple **Node.js File Organizer** that automatically sorts files into folders based on their file extensions.

For example, all `.pdf` files are moved into a `pdf` folder, `.jpg` files into a `jpg` folder, `.zip` files into a `zip` folder, and so on.

The program only processes **files** and safely ignores existing folders.

---

## ✨ Features

- 📁 Organizes files by extension.
- 📂 Automatically creates extension folders if they don't exist.
- 🚀 Moves files into their respective folders.
- ✅ Ignores directories to prevent errors.
- ⚡ Uses asynchronous file system operations (`fs/promises`).

---

## 🛠️ Technologies Used

- Node.js
- JavaScript (ES Modules)
- `fs/promises`
- `fs`
- `path`

---

## 📁 Project Structure

```
File-Organizer/
│── organizer.js
│── README.md
```

After running the program, the directory will look like:

```
Downloads/
│── pdf/
│   ├── Assignment.pdf
│   └── Notes.pdf
│
│── jpg/
│   ├── image1.jpg
│   └── image2.jpg
│
│── zip/
│   └── project.zip
│
│── cpp/
│   └── q2.cpp
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/file-organizer.git
```

### 2. Navigate to the project directory

```bash
cd file-organizer
```

### 3. Ensure Node.js is installed

```bash
node -v
```

---

## ▶️ Usage

### Step 1

Open the source code and update the `base` variable with the path of the folder you want to organize.

```javascript
const base = "C:\\Users\\ASUS\\Downloads";
```

### Step 2

Run the program:

```bash
node organizer.js
```

The program will automatically organize all files inside the specified directory.

---

## 🔄 How It Works

1. Reads all items from the specified directory.
2. Checks whether each item is a file.
3. Skips folders.
4. Extracts the file extension.
5. Creates a folder for the extension if it doesn't exist.
6. Moves the file into the corresponding folder.

---

## 📌 Example

### Before

```
Downloads/
│── report.pdf
│── notes.pdf
│── image.jpg
│── project.zip
│── code.cpp
```

### After

```
Downloads/
│── pdf/
│   ├── report.pdf
│   └── notes.pdf
│
│── jpg/
│   └── image.jpg
│
│── zip/
│   └── project.zip
│
│── cpp/
│   └── code.cpp
```

---

## 📜 Code Explanation

### Read all files

```javascript
const files = await fs.readdir(base);
```

Reads all files and folders from the target directory.

---

### Skip folders

```javascript
const stat = await fs.stat(itemPath);

if (!stat.isFile()) {
    continue;
}
```

Ensures only files are processed.

---

### Extract file extension

```javascript
let ext = item.split(".").pop();
```

Obtains the file extension (e.g., `pdf`, `jpg`, `zip`).

---

### Create folder if needed

```javascript
if (!fsn.existsSync(path.join(base, ext))) {
    await fs.mkdir(path.join(base, ext));
}
```

Creates the extension folder only if it doesn't already exist.

---

### Move the file

```javascript
await fs.rename(
    path.join(base, item),
    path.join(base, ext, item)
);
```

Moves the file into its corresponding extension folder.

---

## 📚 Concepts Demonstrated

- ES Modules (`import`)
- Async/Await
- File System Operations
- Directory Traversal
- Path Handling
- File Metadata (`fs.stat`)
- File Renaming & Moving
- Conditional Folder Creation

---

## ⚠️ Limitations

- Files without an extension are placed in a folder named after the filename (e.g., a file named `README` would create a `README` folder). You can add a check to skip such files if desired.
- Multi-extension files (e.g., `archive.tar.gz`) are organized by their last extension (`gz`).
- Hidden files are treated like normal files.

---

## 🔮 Future Improvements

- Organize files by categories (Images, Documents, Videos, Music, Archives, etc.).
- Support recursive organization of subfolders.
- Add a command-line interface (CLI).
- Allow users to specify the target directory via command-line arguments.
- Display a summary showing the number of files moved.
- Add logging and error handling for failed operations.

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

Developed using **Node.js** to demonstrate file system operations and automation with JavaScript.