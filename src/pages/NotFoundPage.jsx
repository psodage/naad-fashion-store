import { Link } from 'react-router-dom';
import Container from '../components/layout/Container';
import Button from '../components/ui/Button';

function NotFoundPage() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-gray-500">
        404
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
        Page not found
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-gray-600 md:text-base">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link to="/" className="mt-8 inline-block">
        <Button>Back to Home</Button>
      </Link>
    </Container>
  );
}

export default NotFoundPage;
