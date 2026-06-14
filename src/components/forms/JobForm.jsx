import React, { useState } from 'react'
import Input from '../common/Input'
import Select from '../common/Select'
import TextArea from '../common/TextArea'
import Button from '../common/Button'
import { WORK_TYPES, JOB_STATUSES } from '../../constants'
import { validateJobForm } from '../../utils/validators'

const DEFAULTS = {
  title: '',
  company: '',
  location: '',
  type: 'Remote',
  salary: '',
  status: 'Applied',
  notes: '',
  url: '',
}

const JobForm = ({ initialValues = {}, onSubmit, onCancel, submitLabel = 'Add Application' }) => {
  const [form, setForm] = useState({ ...DEFAULTS, ...initialValues })
  const [errors, setErrors] = useState({})

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }))

  const handleSubmit = () => {
    const validationErrors = validateJobForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSubmit(form)
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <Input
          label="Job Title"
          placeholder="e.g. Senior Engineer"
          value={form.title}
          onChange={set('title')}
          error={errors.title}
        />
        <Input
          label="Company"
          placeholder="e.g. Stripe"
          value={form.company}
          onChange={set('company')}
          error={errors.company}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <Input
          label="Location"
          placeholder="City, State or Remote"
          value={form.location}
          onChange={set('location')}
        />
        <Select label="Work Type" options={WORK_TYPES} value={form.type} onChange={set('type')} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <Input
          label="Salary Range"
          placeholder="e.g. $120k–$160k"
          value={form.salary}
          onChange={set('salary')}
        />
        <Select label="Status" options={JOB_STATUSES} value={form.status} onChange={set('status')} />
      </div>

      <Input
        label="Job URL"
        placeholder="https://company.com/careers/job"
        value={form.url}
        onChange={set('url')}
      />

      <TextArea
        label="Notes"
        placeholder="Interview notes, contacts, follow-ups..."
        value={form.notes}
        onChange={set('notes')}
      />

      <div className="flex gap-2.5 justify-end mt-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {submitLabel}
        </Button>
      </div>
    </div>
  )
}

export default JobForm
