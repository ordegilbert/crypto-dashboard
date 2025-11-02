import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  return (
    <>
      {totalPages > 0 ? (
        <div className="flex justify-center items-center mt-6 gap-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
          >
            <ChevronLeft/>
          </button>

          <span className="text-m ml-4 mr-4 text-gray-600">
            Page {currentPage ?? 1} of {totalPages ?? 1}
          </span>

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
          >
            <ChevronRight/>
          </button>
        </div>
      ) : null}
    </>
  );
}
