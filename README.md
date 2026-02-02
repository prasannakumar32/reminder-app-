# Reminder App

A professional reminder application built with Angular 17 and RxJS, featuring real-time clock functionality, validation, and modern UI design.

## Features

- ⏰ **Live Clock Display**: Real-time clock with normal and fast mode (1 minute = 1 second)
- 📝 **Reminder Management**: Add, view, and track reminders with automatic strikeout
- ✅ **Smart Validation**: Comprehensive input validation with error handling
- 🎨 **Professional UI**: Modern, responsive design with smooth animations
- 🕐 **Time Picker**: Intuitive time selection with past-time prevention
- 📱 **Responsive Design**: Optimized for all screen sizes

## Technical Stack

- **Frontend**: Angular 17 with TypeScript
- **Reactive Programming**: RxJS for real-time updates
- **Styling**: Modern CSS with animations and transitions
- **State Management**: Component-based architecture

## Getting Started

### Prerequisites
- Node.js 16+ 
- Angular CLI 17+

### Installation

1. Clone the repository:
```bash
git clone https://github.com/prasannakumar32/reminder-app.git
cd reminder-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200`

## Usage

### Adding Reminders
1. Enter reminder text (3-100 characters)
2. Click the green clock icon to show time picker
3. Select a future time
4. Click the blue "Add Reminder" button

### Clock Features
- **Normal Mode**: Real-time display
- **Fast Mode**: Click the red clock to activate (1 minute = 1 second)
- **Auto-strikeout**: Reminders automatically strike through when time passes

### Validation Rules
- Reminder text must be 3-100 characters
- Time must be in the future
- Real-time validation feedback
- Professional error messages

## Project Structure

```
src/
├── app/
│   ├── app.component.ts          # Main application component
│   ├── app.module.ts             # Angular module configuration
│   ├── clock/
│   │   └── clock.component.ts   # Live clock with fast mode
│   └── reminder-list/
│       └── reminder-list.component.ts  # Reminder management
├── styles.css                    # Global styles and animations
├── index.html                    # HTML entry point
└── main.ts                       # Application bootstrap
```

## Key Components

### ClockComponent
- Real-time clock display
- Fast mode toggle (1 minute = 1 second)
- RxJS interval-based updates
- Smooth animations and transitions

### ReminderListComponent
- Reminder CRUD operations
- Real-time validation
- Auto-strikeout functionality
- Time picker integration

## Validation Features

- **Text Validation**: Required, min/max length checks
- **Time Validation**: Future time requirement
- **Visual Feedback**: Error states and messages
- **Smart Defaults**: Auto-set time to current + 1 hour

## Design Features

- **Modern UI**: Professional gradient backgrounds
- **Animations**: Smooth transitions and micro-interactions
- **Responsive**: Mobile-friendly design
- **Accessibility**: Proper focus management and ARIA support

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Author

**Prasanna Kumar** - [GitHub](https://github.com/prasannakumar32)

## Acknowledgments

- Angular Team for the excellent framework
- RxJS for reactive programming capabilities
- Modern CSS techniques for beautiful UI
