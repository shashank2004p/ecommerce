import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <h1 className="text-6xl font-bold text-gray-300">404</h1>
      <p className="mt-2 text-gray-600 text-center">Page not found.</p>
      <Link to="/" className="mt-6">
        <Button variant="primary">Go to Home</Button>
      </Link>
    </div>
  );
}
