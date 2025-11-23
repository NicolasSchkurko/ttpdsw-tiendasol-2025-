import Pagination from "react-bootstrap/Pagination";
import "./Paginacion.css";

export default function CustomPagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) return null; // No mostrar si solo hay 1 página

  const paginationItems = [];

  // Mostrar un rango acotado de páginas (ej: 1 … 4 5 6 … 10)
  const maxVisible = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = startPage + maxVisible - 1;

  if (endPage > totalPages) {
    endPage = totalPages;
    startPage = Math.max(1, endPage - maxVisible + 1);
  }

  if (startPage > 1) {
    paginationItems.push(
      <Pagination.Item
        key={1}
        onClick={() => onPageChange(1)}
        aria-label={`Ir a la página 1`}
      >
        1
      </Pagination.Item>,
    );
    if (startPage > 2)
      paginationItems.push(
        <Pagination.Ellipsis
          key="start-ellipsis"
          disabled
          aria-hidden="true"
        />,
      );
  }

  for (let i = startPage; i <= endPage; i++) {
    paginationItems.push(
      <Pagination.Item
        key={i}
        active={i === currentPage}
        onClick={() => onPageChange(i)}
        aria-current={i === currentPage ? "page" : undefined}
        aria-label={
          i === currentPage ? `Página actual, ${i}` : `Ir a la página ${i}`
        }
      >
        {i}
      </Pagination.Item>,
    );
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1)
      paginationItems.push(
        <Pagination.Ellipsis key="end-ellipsis" disabled aria-hidden="true" />,
      );
    paginationItems.push(
      <Pagination.Item
        key={totalPages}
        onClick={() => onPageChange(totalPages)}
        aria-label={`Ir a la pagina ${totalPages}`}
      >
        {totalPages}
      </Pagination.Item>,
    );
  }

  return (
    <Pagination className="pagination-container">
      <Pagination.First
        disabled={currentPage === 1}
        onClick={() => onPageChange(1)}
        aria-label="Primera página"
      />
      <Pagination.Prev
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Página anterior"
      />
      {paginationItems}
      <Pagination.Next
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Pagina siguiente"
      />
      <Pagination.Last
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(totalPages)}
        aria-label="Última página"
      />
    </Pagination>
  );
}
