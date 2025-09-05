# ATS Resume Builder

A modern, ATS-friendly resume builder built with Angular 17 and Material Design.

## Features

- **ATS-Optimized**: Creates clean, scannable resumes that pass through Applicant Tracking Systems
- **Real-time Preview**: See your resume update as you type
- **Material Design**: Beautiful, modern UI with Google's Material Design components
- **Print-ready**: Optimized for printing and PDF export
- **Responsive**: Works on desktop, tablet, and mobile devices
- **Form Validation**: Built-in validation to ensure all required fields are completed
- **Skills Management**: Easy chip-based skill entry system
- **Multiple Sections**: Personal info, professional summary, work experience, education, and skills

## Prerequisites

Before running this application, make sure you have:

- **Node.js 18.13.0 or higher** (Current system has v12.22.1 - needs upgrade)
- **npm 8.0.0 or higher**

### Upgrading Node.js

To upgrade Node.js on macOS:

1. **Using Homebrew** (recommended):
   ```bash
   brew install node
   ```

2. **Using Node Version Manager (nvm)**:
   ```bash
   # Install nvm if you don't have it
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   
   # Restart terminal or source profile
   source ~/.bashrc  # or ~/.zshrc
   
   # Install and use latest LTS Node.js
   nvm install --lts
   nvm use --lts
   ```

3. **Download from official website**:
   Visit https://nodejs.org/ and download the LTS version

## Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd "/Users/pankajlahoti/Desktop/untitled folder/angular form"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   # or
   npx ng serve
   ```

4. **Open your browser** and navigate to `http://localhost:4200`

## Available Scripts

- `npm start` - Start the development server
- `npm run build` - Build the project for production
- `npm run build --prod` - Build with production optimizations
- `npm test` - Run unit tests
- `npm run lint` - Run linting

## Project Structure

```
angular form/
├── src/
│   ├── app/
│   │   └── app.component.ts    # Main application component
│   ├── assets/                 # Static assets
│   ├── index.html             # Main HTML file
│   ├── main.ts                # Application bootstrap
│   └── styles.css             # Global styles
├── angular.json               # Angular configuration
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
└── README.md                  # This file
```

## Usage

1. **Fill out your information** in the form on the left side
2. **See real-time preview** of your resume on the right side
3. **Add multiple work experiences** and education entries using the "Add" buttons
4. **Manage skills** using the chip input system
5. **Lock the form** when you're satisfied with your resume
6. **Print or save as PDF** using the print button

## Features in Detail

### Personal Information
- Full name, email, phone number with country code
- Address, LinkedIn profile, and portfolio URL

### Professional Summary
- Auto-expanding textarea for your career summary

### Work Experience
- Multiple work experience entries
- Predefined role suggestions with custom role option
- Bullet-point responsibilities formatting

### Education
- Multiple education entries
- Institution, degree, dates, and additional details

### Skills
- Chip-based skill entry system
- Easy addition and removal of skills

### Form Controls
- Lock/unlock functionality to prevent accidental changes
- Form validation and required field indicators

## Troubleshooting

### Node.js Version Error
If you see "The Angular CLI requires a minimum Node.js version of v18.13", upgrade Node.js using one of the methods above.

### Dependencies Issues
If you encounter dependency issues:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use
If port 4200 is already in use:
```bash
npx ng serve --port 4201
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the package.json file for details.

## Support

For issues or questions, please check the troubleshooting section above or create an issue in the project repository. 