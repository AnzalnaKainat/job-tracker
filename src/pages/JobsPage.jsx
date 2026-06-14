import React, { useState } from 'react'
import { Plus, Inbox } from 'lucide-react'
import JobFilters from '../features/jobs/JobFilters'
import JobTable from '../features/jobs/JobTable'
import JobKanban from '../features/jobs/JobKanban'
import Modal from '../components/common/Modal'
import ConfirmDialog from '../components/common/ConfirmDialog'
import JobForm from '../components/forms/JobForm'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import { SkeletonTable } from '../components/common/Skeleton'
import { useJobs } from '../hooks/useJobs'

const JobsPage = () => {
  const {
    jobs,
    filteredJobs,
    isLoading,
    filters,
    viewMode,
    addJob,
    updateJob,
    deleteJob,
    setSearch,
    setStatusFilter,
    setSortBy,
    resetFilters,
    setViewMode,
  } = useJobs()

  const [showAdd, setShowAdd] = useState(false)
  const [editJob, setEditJob] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const handleAdd = (data) => {
    addJob(data)
    setShowAdd(false)
  }

  const handleUpdate = (data) => {
    updateJob(editJob.id, data)
    setEditJob(null)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <h1 className="text-[22px] font-extrabold text-gray-900 tracking-tight mb-1">Applications</h1>
          <p className="text-[13.5px] text-gray-500">{jobs.length} total applications tracked</p>
        </div>
        <Button icon={Plus} onClick={() => setShowAdd(true)}>
          Add Application
        </Button>
      </div>

      <JobFilters
        filters={filters}
        setSearch={setSearch}
        setStatusFilter={setStatusFilter}
        setSortBy={setSortBy}
        resetFilters={resetFilters}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      {isLoading && jobs.length === 0 && <SkeletonTable rows={6} />}

      {!isLoading && filteredJobs.length === 0 && (
        <EmptyState
          icon={Inbox}
          title="No applications found"
          description={
            filters.search || filters.status !== 'All'
              ? 'Try adjusting your search or filters.'
              : 'Start tracking your job applications.'
          }
          actionLabel="Add Your First Application"
          onAction={() => setShowAdd(true)}
        />
      )}

      {!isLoading && filteredJobs.length > 0 && viewMode === 'table' && (
        <JobTable jobs={filteredJobs} onEdit={setEditJob} onDelete={setDeleteTarget} />
      )}

      {!isLoading && filteredJobs.length > 0 && viewMode === 'grid' && (
        <JobKanban jobs={filteredJobs} onEdit={setEditJob} />
      )}

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Application">
        <JobForm onSubmit={handleAdd} onCancel={() => setShowAdd(false)} />
      </Modal>

      <Modal isOpen={!!editJob} onClose={() => setEditJob(null)} title="Edit Application">
        {editJob && (
          <JobForm
            initialValues={editJob}
            onSubmit={handleUpdate}
            onCancel={() => setEditJob(null)}
            submitLabel="Save Changes"
          />
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Remove Application"
        message={
          deleteTarget
            ? `Remove your application to ${deleteTarget.title} at ${deleteTarget.company}? This can't be undone.`
            : ''
        }
        confirmLabel="Remove"
        onConfirm={() => deleteTarget && deleteJob(deleteTarget.id)}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  )
}

export default JobsPage
