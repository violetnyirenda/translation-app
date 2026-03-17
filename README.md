# Multilingual Translation Web Application

##  Project Overview

This project is a web-based multilingual translation application that allows users to translate short text between languages in real time. It was developed as part of a Full Stack Development assignment.

The application integrates with an external translation API to provide instant translations and includes additional user-friendly features such as text-to-speech, copy functionality, and real-time translation.

---

##  Objective

The goal of this project is to design and implement an interactive translation interface that allows users to:

* Enter text
* Select source and target languages
* Translate text instantly using an API

---

##  Technologies Used

* HTML
* CSS
* JavaScript
* MyMemory Translation API

---

##  Features Implemented

### Core Features

* Translation interface based on the provided design
* Default translation on page load ("Hello, how are you" → French)
* User text input (maximum 500 characters)
* Translate button to trigger translation
* Source language selection (Detect Language, English, French)
* Target language selection
* Switch language functionality
* Copy text (input and output)
* Text-to-Speech (listen to input and translated text)

---

###  Bonus Features

* Real-time translation using **debounce**
* Loading indicator during translation
* Error handling for API failures
* Responsive mobile design
* Dark mode toggle
* Character counter for input text

---

## 🔌 API Integration

The application uses the MyMemory Translation API:

https://api.mymemory.translated.net/get

### Example Request

```
GET /get?q=Hello&langpair=en|fr
```

### Parameters

* `q` → Text to translate
* `langpair` → Source and target language (e.g., `en|fr`)

---

##  How It Works

1. User enters text into the input field
2. User selects source and target languages
3. The application sends a request to the translation API
4. The API returns translated text in JSON format
5. The result is displayed in the output area

Real-time translation is achieved using a debounce function to limit API calls while typing.

---

## 📱 Responsive Design

The application is fully responsive and works on:

* Desktop
* Tablets
* Mobile devices

---

##  Dark Mode

Users can toggle between light mode and dark mode for better user experience.

---

##  Setup Instructions

1. Download or clone the project folder
2. Ensure all files are in the same directory:

   * index.html
   * style.css
   * script.js
3. Open `index.html` in any web browser
4. Start translating text

---

##  Error Handling

If the API request fails:

* A user-friendly error message is displayed
* The application does not crash

---

##  Evaluation Criteria Coverage

This project satisfies all required assessment criteria:

* Interface implementation
* API integration
* Application functionality
* Code structure and readability
* User experience and bonus features

---

##  Author
 Name: [Violet Nyirenda]

Course: Full Stack Development
