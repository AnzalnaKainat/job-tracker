import React from 'react'
import Modal from './Modal'
import Button from './Button'

const ConfirmDialog = ({ isOpen, title, message, confirmLabel = 'Confirm', onConfirm, onClose }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
    <p className="text-sm text-gray-600 leading-relaxed mb-6">{message}</p>
    <div className="flex gap-2.5 justify-end">
      <Button variant="secondary" onClick={onClose}>
        Cancel
      </Button>
      <Button
        variant="danger"
        onClick={() => {
          onConfirm()
          onClose()
        }}
      >
        {confirmLabel}
      </Button>
    </div>
  </Modal>
)

export default ConfirmDialog
