# To-Do List – React Native

A feature-rich mobile task-management application built with **React Native, EXPO and SQLite**. Designed to help users organize their daily activities through customizable categories, subtasks, tasks progress tracking, and an interactive user interface.

The app uses a local SQLite database for persistent storage witho no dependency on a remote backend or cloud database.

---

## Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Features](#2-features)
- [3. Technologies](#3-technologies)
- [4. Project Structure](#4-project-structure)
- [5. Installation and Setup](#5-installation-and-setup)
- [6. Application Architecture](#6-application-architecture)
- [7. Database and Local Storage](#7-database-and-local-storage)
- [8. Task Management](#8-task-management)
- [9. Categories and Filtering](#9-categories-and-filtering)
- [10. Navigation and User Interactions](#10-navigation-and-user-interactions)
- [11. Animations and Gestures](#11-animations-and-gestures)
- [12. Additional Functionality](#12-additional-functionality)
- [13. Conclusion](#13-conclusion)

---

## 1. Project Overview

This project is a personal task managment application developed using React Native and EXPO

The main objective was to build a mobile application that goes beyond basic task creation and deletion, providing users with tools to organize their activities (for anxiety burned out), break larget tasks into smaller steps(anti-procastinating mechanism for small reward on the way), monitor progress, and customize their working environment.

The application follows a component-based architecture, separating UI components aplication state, navigation and database operation into distinct responsibilities.

One of the main architectural decision was to use SQLite as the primary data storage solution. This allows the application to maintain structured, persistent data directly on the device without requiring an external backend.

The project also explores several practical aspect of mobile development, includin gesture recognition, animations, asynchronous operations, state managment and native device integration.
---

## 2. Features

### Task Management

- Create new tasks, Delete, Edit existing tasks.
- Mark tasks as completed or active.
- View all tasks and access task-specific screens.
- Store task information locally between application sessions.
- Access tasks through different application screens.
- Organize tasks using categories.

### Subtask and Progress Tracking
- Break larger tasks into smaller subtasks.
- Create, edit and manage individual subtasks.
- Mark subtask as completed independently.
- Track task progress based on completed subtasks.
- Display completion progress through a visual progress indicatior.
- Maintain a custom ordering of subtasks.

### Categories and Organization

- Create and manage categories.
- Assign a category when creating or editing a task.
- Customize category colors and backgrounds images.
- Mark frequently used categories as favorites.
- Display favorite categories separetly for easier access.
- Filter the task list by selecting a category.
- Work with customizable categories.

### Interactive Task Managment

- Reorder tasks using drag gesture.
- Delete tasks through swipe interactions.
- Use animated task-card interactions.
- Receive haptic feedback during supported interactions.

### Theme Customization

- Customize the applications's greeting appearance.
- Change color used by different sections of the Home screen.
- Customize the motivational message.
- Select a personal background image from the device's photo library.
- Preview customization changes before saving them.
- Apply or discard changes through the theme editor

### User Interface

- Bottom-tab and stack-based navigation.
- Reusable components.
- Different task-card presentations across screens.
- Gesture-based interactions.
- Animated transition powered by React native Reanimated.
- Haptic feedback through Expo Haptics.
- Import and export functionality for app data. todo
- Responsive layouts using React Native components.
---

## 3. Technologies

| Technology | Purpose |
|---|---|
| Reanimated Color Picker | Color selection and customization |
| React Native Reanimated | Animations and transitions |
| React Native | Cross-platform mobile application framework |
| React Native Worklets | Worklet-based animations and gesture execution |
| React Native Gesture Handler | Gesture-based interactions |
| React Native Element Dropdown | Dropdown selection components |
| React Native SVG | Vector Graphics and progress indicators |
| React Native Progress | Progress Visualizations |
| React Navigation 7 | Bottom-tab and stack navigation |
| React Context API | Shared application state |
| Lodash | Utility functions |
| Expo SDK 58 | Development environment and native module integration |
| Expo SQLite | Local relational database |
| Expo Haptics | Haptic feedback |
| Expo ImagePicker | Accesing device image library |
| Expo DateTimePicker | Native date and time selection |
| Expo Vector Icons | Interface icons |
| Expo LinearGradient | Gradient backgrounds and visual effects |
| JavaScript | Application logic and functionality |
| emoji-regex | Emoji-related text handling |

### Core Version

- EXPO SDK: 58
- REACT NATIVE: 0.88.1
- REACT: 19.3.0
- JAVASCRIPT
---

## 4. Installation and Setup

### Prerequisites

- Node.js
- npm
- Expo Go or an Android/iOS development environment

### Clone the Repository

```bash
git clone https://github.com/J-Nguyen-web/todo-list-react-native.git
cd todo-list-react-native
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npx expo start
```

The project also provides the following npm scripts:

```bash
npm start
npm run android
npm run ios
npm run web
```
// todo install via QR-code 
Use the Expo development server to open the application on a compatible device or emulator.
---

## 5. Application Architecture

The application follows a modular, component-based architecture. Screens compose reusable UI components, while database-related operations are handled asynchronously through SQLite. Each part of the application has a define responsibility, helping to keep UI rendering, state managment, navigation, and data persistance separated.

### Main Architectural Layers:

- **Screens:** 
Represent individual application views and combine reusable components to implement spcific functionality

- **Components:** 

Reusable UI elements responsible for displaying information and handling user interactions.
Examples includes task card, category card, buttons, progress indicators, and other interface elements

- **Context:** 
Manage shared application state using  React Context API.

The application uses separate context for different areas of responsibility:
- CategoryProvider - manage category-related state and operations.
- TaskProvider - manage task-related state and operations.
- ThemeProvider - manage saved and temporary theme settings


- **Navigation:** Controls movement between tab screens and stack screens.
- **Database layer:** Initializes the local database and executes SQL operations.
- **Services:** Encapsulate database operations and provide reusable methods for interacting with SQLite        .
- **Assets:** Stores static resources used by the application.

This separation keeps UI rendering independent from the SQL statements used to persist data.

Provider Hierarchy

the application uses the following provider structure:

    <SQLiteProvider>
        <GestureHandlerRootView>
            <CategoryProvider>
                <TaskProvider>
                    <ThemeProvider>
                        <SafeAreaProvider>
                            <NavigationContainer>

This arrangment ensure database access shared application state are available to the components that depend on them.
---

## 6. Database and Local Storage

### SQLite

The application uses **Expo SQLite** with a local database named `todo.db` and contains the information required to manage tasks, categories and subtasks.

SQLite is a relational database stored on the device. It does not require a remote server or an internet connection for the application's local task-management operations.

The database is used to persist task and category information. Data is read from and written to SQLite through asynchronous database operations.

### Database Structure

The database consists of three primary tables.

| Table | Responsibility |
|---|---|
| tasks | stores task information, completion status and category relationships. |
| categories | Stores category names, vvisual customization settings, and favorite status. |
| subtasks | Stores individual subtasks, completion status and ordering information. |

### Relationships the database uses relational identifiers to connect related records.

- A task can belong to a category through category_id.
- A task can have multiple subtasks.
- Each subtask belongs to its corresponding task.
- Subtasks maintain their own position within a task.

There relationships allow the application to retrieve and update related information without duplicating entire records.

### Database implementation

The database layer includes several importan implementation details:

- **SQLite Foreign-key constraints:** Enforces relationships between tasks, categories and subtasks.
- **WAL journal mode:** Configures SQLite Write-Ahead Logging mode to improve read/write concurrency.
- Parameterized SQL queries: Uses bound parameters for database values to reduce SQL injection risks.
- Asynchronous database operations: Uses Expo SQLite's asyncronous API (runAsync, getAllAsync and execAsync).


### Persistence

The application does not depend on AsyncStorage, Firebase or a hosted database for its task storage. Instead, SQLite provides structured storage and supports operations such as:

- Selecting records for display.
- Inserting new tasks.
- Updating existing task information.
- Changing a task's completion state.
- Deleting records.
- Associating tasks with categories.

Database changes are performed with parameterized SQL queries, keeping values separate from the SQL statement.
---

## 7. Task Management

Task management implements the main CRUD operations: Create, Read, Update, and Delete.

### Create

When a user creates a task, the application collects the task information and saves a new record in the SQLite database. The task can be associated with a category and other supported task details.

### Read

Task screens retrieve records from SQLite and display them in the appropriate lists. The application can present tasks in different views, including the general task list and category-filtered lists.

### Update

Existing tasks can be modified using their unique identifiers. When a task is edited, the application updates the corresponding database record using its unique task ID.

The update operation changes the relevant task fields, such as its title, description, category, and update timestamp.

### Complete and Reopen

A task's completion state is represented in the database using an integer value:

- `0` – active / not completed
- `1` – completed

Toggling the completion state updates the task record in SQLite. This allows the application to distinguish active tasks from completed tasks without deleting either.

### Delete

Tasks can be deleted through the application's tasks-managment functionality. 

Database operations are performed through dedicated service functions rather than directly inside presentation components.

Deleting a task removes the corresponding record from the local database using its ID.

### Subtasks and Progress Calculation

Subtasks provide a way to divide larger tasks into smaller, manageable actions.

Each subtask has its own completion state.

Task progress is calculated using the relationship between completed subtasks and the total number of subtasks.

This allows the application to display a completion percentage instead of relying exclusively on a simple completed/not-completed state.

### Task Reordering

Tasks can be reordered through drag gestures.

The application maintain the updated ordering so that the tasks list eflects the user's preffered arrangment.
---

## 8. Categories and Filtering

Categories provide a way to organize tasks and make larger task lists easier to navigate.

A task can be associated with a category through its category ID. This relationship allows the application to retrieve or filter tasks belonging to a particular category.

### Category Management

Categories can be customized through their available properties, including:

- Name
- Icon
- Color
- Background
- Favorite status

Category information is stored in SQLite, allowing customization to persist between application sessions.

### Favorite Categories

Frequently used categories can be marked as favorites.

This provides a more convenient way to acess commonly used task groups without having to navigate through the entire category collection.

### Filtering

The application supports category-based filtering. Selecting a category card or category option changes which tasks are displayed.

Category filtering is handled through the screen/navigation state and the task data retrieved from SQLite. The selected category determines the subset of tasks shown in the list.

## 9 Theme Customization

The application includes a theme editor that allows users to personalize the Home screen.

Rather than applying one global color the entire application, the editor provides control over specific visual elements.

### Customization Options

- Greeting text color.
- Daily task section color.
- Favorite categories section color.
- Motivational Message
- Home screen background image.

### Draft and Saved Settings

Theme customization uses a distinction betwee saved settings and temporary editing state.

The theme context maintains:

- **savedTheme** - the currently persisted theme configuration.
- **draftTheme** - temporary setting being edited.
- **isEditing** - indicates wheter the editor is active.
- **isLoading** - track the loading state.

This allows users to experiment with customization without immediately changing the saved configuration 

### Editing Workflow

The theme editor supports three main operations:

**Begin editing**
Creates a temporary editing state based on the saved configuration.

**Save changes**
Applies the edited configuration and persists the new settings.

**Discard changes**
Abandons unsaved modifications and restores the previous saved configuration.

This approach separates the editing experience from the persistence layer and avoids saving every individual change immediately.

### Background Image Section

The application uses Expo ImagePicker to access images from the device's photo library.

The selected image can be used as a personalized Home Screen background.

## 10. Navigation and User Interactions

The application uses **React Navigation** with bottom tabs and stack navigation.

- **Bottom-tab navigation** provides access to the main sections of the application.
- **Stack navigation** is used for screens that are opened from another screen, such as task-related screens.
- **Navigation parameters** allow screens to receive values such as a task ID or category ID.THis allows the same screen to handle both task creation and modification without manintainig two separate implementation.
###  Shared Screens

Reusing screens for related operations reduces duplicated UI and buisness logic.

The application also handles tab interactions. For example, selecting a tab can reset or update the active task filter so that the user can return to the unfiltered task list.

## 11. Animations and Gestures

The application uses React Native Reanimated and React Native Gesture Handler to support animated and gesture-based interactions.

- **Reanimated** provides performant animations that run within the React Native animation system.
- **Gesture Handler** provides gesture recognition for interactive elements.
- **Expo Haptics** can provide tactile feedback for supported interactions.

These libraries improve the interaction experience while keeping gesture handling and animation logic separate from database operations.

## 12. Additional Functionality

The application includes additional utilities beyond basic task CRUD:

- **Date and time selection:** Uses a native date/time picker for supported scheduling inputs.
- **Customizable categories:** Allows category information to be managed by the application.
- **Import and export:** Provides functionality for transferring application data.
- **Different task-card styles:** Task cards can be presented differently depending on the screen.
- **Emoji handling:** Uses `emoji-regex` for emoji-related text processing.

## 13. Conclusion

The To-Do List application demonstrates how to build a mobile application with React Native and Expo while keeping data persistence local through SQLite.

It brings together task CRUD operations, category organization and filtering, navigation, native date/time selection, gestures, and animations. The project also demonstrates a separation between interface components and database operations, providing a practical foundation for further React Native development.
