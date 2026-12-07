import { Component } from "react";
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false
    };
  }
 
  static getDerivedStateFromError() {
    return {
      hasError: true
    };
  }
 
  componentDidCatch(error, info) {
    console.error("Application Error:", error, info);
  }
 
  handleRetry = () => {
    this.setState({
      hasError: false
    });
  };
 
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50">
 
          <h2 className="text-2xl font-bold text-red-600">
            Something went wrong!
          </h2>
 
          <p className="text-gray-500 mt-3">
            An unexpected application error occurred.
          </p>
 
          <button
            onClick={this.handleRetry}
            className="mt-5 bg-blue-600 text-white px-5 py-3 rounded-lg"
          >
            Try Again
          </button>
 
        </div>
      );
    }
    return this.props.children;
  }
}
export default ErrorBoundary;