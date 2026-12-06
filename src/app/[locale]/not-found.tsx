import { Link } from '@/i18n/navigation';

export default function NotFound() {
  return (
    <div className="section-wrap text-center">
      <h1 className="text-3xl font-bold text-navy">404</h1>
      <p className="mt-4 text-ink-muted">Page not found / पृष्ठ सापडले नाही</p>
      <Link href="/" className="mt-6 inline-block text-saffron underline">
        Home / मुख्यपृष्ठ
      </Link>
    </div>
  );
}