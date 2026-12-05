# COR Medical Centers
### Medical Appointment Booking Website

A responsive medical appointment website built with HTML5, CSS3, JavaScript, and Microsoft Azure.

## 1. Project Overview

COR Medical Centers is a cloud-hosted medical appointment website developed as a personal web development and cloud computing project.

The website provides information about three medical services and allows visitors to submit a simulated appointment request by selecting a specialty, healthcare provider, preferred date, and time.

The project explores frontend development fundamentals and static website deployment using Microsoft Azure Storage.

## 2. Project Objectives

- Develop a responsive and user-friendly medical website.
- Implement interactive appointment request functionality using JavaScript.
- Organize website content using HTML and CSS.
- Deploy a static website using Microsoft Azure Storage.
- Understand cloud hosting and public endpoint configuration.

## 3. Medical Services

| Medical Service | Healthcare Provider |
|---|---|
| Pain Management | Dr. Choxi |
| Physician Assistant | PA Maria Salado |
| Chiropractic Care | Dania Salal |

## 4. Key Features

- Responsive website design.
- Medical services and provider information.
- Interactive appointment request form.
- Automatic provider selection based on the selected specialty.
- Appointment date and time selection.
- Client-side form validation.
- Appointment request confirmation.
- Public website accessibility through an Azure endpoint.

## 5. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and content |
| CSS3 | Visual design and responsive layout |
| JavaScript | Form interactions and validation |
| Microsoft Azure Storage | Static website hosting |
| Azure Blob Storage | Website file storage |
| Microsoft Azure Portal | Cloud resource configuration |

## 6. Azure Architecture

The website was deployed using Azure Storage Static Website Hosting.

The deployment architecture consists of:

1. **Azure Storage Account:** Created to provide cloud storage for the website.
2. **Static Website Hosting:** Enabled through the Azure Storage configuration.
3. **$web Container:** Used to store the website files.
4. **Index Document:** Configured as `index.html`.
5. **Primary Endpoint:** Provides public access to the deployed website.

### Deployment Flow

Local Website Files → Azure Storage Account → $web Container → Static Website Hosting → Public Endpoint

## 7. Deployment Process

The project was deployed directly through the Microsoft Azure Portal.

1. Created an Azure Storage Account.
2. Enabled the Static Website feature.
3. Configured `index.html` as the index document.
4. Accessed the automatically generated `$web` container.
5. Uploaded the website file.
6. Retrieved the Primary Endpoint.
7. Verified that the website was publicly accessible.

## 8. Project Screenshots

### Homepage
![COR Medical Centers Homepage](screenshots/homepage.png)

### Medical Services
![Medical Services](screenshots/medical-services.png)

### Appointment Request Form
![Appointment Form](screenshots/appointment-form.png)

### Appointment Confirmation
![Appointment Confirmation](screenshots/appointment-confirmation.png)

### Azure Static Website Configuration
![Azure Static Website](screenshots/azure-static-website.png)

### Azure Storage Container
![Azure Storage Container](screenshots/azure-storage-container.png)

## 9. Live Demo

**Temporary Azure Deployment:** [COR Medical Centers](https://cormedicalweb2026.z13.web.core.windows.net/)

*Note: The website was deployed using a temporary Azure Playground environment. The public endpoint may become unavailable after the lab session expires.*

Please refer to the screenshots in this repository for a visual demonstration.

## 10. Project Limitations

This project is a demonstration website and is not a production-ready medical appointment management system.

- Appointment requests are simulated in the browser.
- No backend service or database is connected.
- Form submissions are not transmitted or permanently stored.
- No real patient or medical information should be entered.

## 11. Future Improvements

Potential improvements include:

- Integrating Azure Functions to process appointment requests.
- Connecting a database to store appointments.
- Implementing secure user authentication.
- Developing an appointment management dashboard.
- Adding automated appointment notifications.
- Implementing appropriate security and privacy controls for healthcare applications.

---

**Developed as a personal web development and cloud computing project.**

*HTML5 | CSS3 | JavaScript | Microsoft Azure*
