import {
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
} from "react-icons/fi";
import { useTranslations } from "next-intl";

const Pagination = ({ data, onPageChange }) => {
  const t = useTranslations("pagination");
  const { currentPage, totalPages, hasNext, hasPrev, lastPage } = data;
  console.log(totalPages);

  // Don't render anything if there are no pages
  if (totalPages <= 0 || totalPages === undefined) {
    return null;
  }

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages && newPage !== currentPage) {
      onPageChange(newPage);
    }
  };

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5; // Show up to 5 pages plus ellipsis and last page

    if (totalPages <= 7) {
      // Show all pages if total pages is 7 or less
      for (let i = 1; i <= totalPages; i++) {
        pages.push(
          <span
            key={`page-${i}`}
            className={i === currentPage ? "active" : ""}
            onClick={() => handlePageChange(i)}
          >
            {i}
          </span>
        );
      }
    } else {
      // More than 7 pages - show first few, ellipsis, and last
      if (currentPage <= 4) {
        // Show first 5 pages and ellipsis + last page
        for (let i = 1; i <= 5; i++) {
          pages.push(
            <span
              key={`page-${i}`}
              className={i === currentPage ? "active" : ""}
              onClick={() => handlePageChange(i)}
            >
              {i}
            </span>
          );
        }
        pages.push(<span key="ellipsis-start">...</span>);
        pages.push(
          <span
            key={`page-${totalPages}`}
            onClick={() => handlePageChange(totalPages)}
          >
            {totalPages}
          </span>
        );
      } else if (currentPage >= totalPages - 3) {
        // Show first page, ellipsis, and last 5 pages
        pages.push(
          <span key="page-1" onClick={() => handlePageChange(1)}>
            1
          </span>
        );
        pages.push(<span key="ellipsis-end">...</span>);
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(
            <span
              key={`page-${i}`}
              className={i === currentPage ? "active" : ""}
              onClick={() => handlePageChange(i)}
            >
              {i}
            </span>
          );
        }
      } else {
        // Show first page, ellipsis, current page and neighbors, ellipsis, last page
        pages.push(
          <span key="page-1" onClick={() => handlePageChange(1)}>
            1
          </span>
        );
        pages.push(<span key="ellipsis-left">...</span>);
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(
            <span
              key={`page-${i}`}
              className={i === currentPage ? "active" : ""}
              onClick={() => handlePageChange(i)}
            >
              {i}
            </span>
          );
        }
        pages.push(<span key="ellipsis-right">...</span>);
        pages.push(
          <span
            key={`page-${totalPages}`}
            onClick={() => handlePageChange(totalPages)}
          >
            {totalPages}
          </span>
        );
      }
    }

    return pages;
  };

  return (
    <div className="pagination">
      <span>
        {t("page")} {currentPage} {t("of")} {totalPages}
      </span>
      <div>
        <FiChevronsLeft
          onClick={() => handlePageChange(1)}
          className={!hasPrev ? "disabled" : ""}
        />
        <FiChevronLeft
          onClick={() => handlePageChange(currentPage - 1)}
          className={!hasPrev ? "disabled" : ""}
        />
        {renderPageNumbers()}
        <FiChevronRight
          onClick={() => handlePageChange(currentPage + 1)}
          className={!hasNext ? "disabled" : ""}
        />
        <FiChevronsRight
          onClick={() => handlePageChange(lastPage)}
          className={!hasNext ? "disabled" : ""}
        />
      </div>
    </div>
  );
};

export default Pagination;
