import { Pagination } from "flowbite-react"

export default function PaginationComp({ page, setPage, totalPages }) {
  if (totalPages <= 1) return null

  return (
    <div className="flex justify-center mt-10">
      <Pagination
        layout="pagination"
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        showIcons
      />
    </div>
  )
}