# RagWebTest

A Vue.js chat interface for the RAG (Retrieval-Augmented Generation) system.

## Features

- **Chat Interface**: Modern, responsive chat UI
- **Markdown Support**: Render markdown with syntax highlighting
- **Source Citations**: Display document sources for each response
- **Real-time Interaction**: Instant message sending and display
- **Error Handling**: Display error messages and network issues
- **Mobile Friendly**: Responsive design for all screen sizes

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Running RagBndTest backend API

## Installation

### Clone the repository

```bash
git clone git@github.com:jiahaopei/RagWebTest.git
cd RagWebTest
```

### Install dependencies

```bash
npm install
```

## Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:8000
```

The API base URL points to your RagBndTest backend. By default, it expects the backend to run on `http://localhost:8000`.

## Usage

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
RagWebTest/
├── src/
│   ├── api/
│   │   └── ragApi.js       # API client for RAG backend
│   ├── components/
│   │   ├── MessageList.vue  # Message list component
│   │   └── MessageInput.vue # Message input component
│   ├── stores/
│   │   └── chat.js          # Chat state management
│   ├── App.vue              # Main application component
│   └── main.js              # Application entry point
├── public/                  # Static assets
├── .env                     # Environment variables
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
└── vite.config.js           # Vite configuration
```

## API Integration

The frontend communicates with the RagBndTest backend through the following endpoints:

### Query

```javascript
POST /query
{
  "query": "Your question here"
}
```

Response:
```javascript
{
  "answer": "AI response",
  "sources": ["path/to/document1.txt", "path/to/document2.txt"]
}
```

### Health Check

```javascript
GET /health
```

## Components

### MessageList

Displays all messages in the chat. Features:
- User and AI message styling
- Markdown rendering with syntax highlighting
- Source citation display
- Timestamps

### MessageInput

Handles user input. Features:
- Multi-line support (Shift+Enter for new line)
- Auto-resize textarea
- Send on Enter
- Loading state

## State Management

The `chat.js` store manages:
- Message history
- Loading state
- Error handling
- API communication

## Customization

### Styling

The application uses scoped Vue styles. To customize the appearance, modify the styles in:
- `src/App.vue` - Main layout
- `src/components/MessageList.vue` - Message styling
- `src/components/MessageInput.vue` - Input styling

### API Configuration

Modify `src/api/ragApi.js` to change:
- Base URL
- Request/Response interceptors
- Error handling
- Timeout settings

## Dependencies

- **Vue 3** - Progressive JavaScript framework
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **Marked** - Markdown parser
- **highlight.js** - Syntax highlighting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Related Projects

- [RagBndTest](https://github.com/jiahaopei/RagBndTest) - RAG backend implementation
