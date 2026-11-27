import { ArrowLeft } from 'lucide-react';
import { navigate, paths } from '../lib/router.js';

export default function BackButton() {
  return (
    <button
      type="button"
      onClick={() => navigate(paths.teacherHome)}
      className="btn btn-secondary btn-small"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      학생 목록으로
    </button>
  );
}
