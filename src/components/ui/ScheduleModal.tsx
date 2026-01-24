import React, { useState } from 'react'
import Modal from './Modal'
import Button from './Button'
import Radio from './Radio'

interface ScheduleModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (schedule: {
    type: 'daily' | 'hourly' | 'fixed-date' | 'fixed-time'
    value: string
  }) => void
  initialSchedule?: {
    scheduledType?: 'date' | 'time'
    scheduledValue?: string
  }
}

const ScheduleModal: React.FC<ScheduleModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialSchedule,
}) => {
  const [scheduleType, setScheduleType] = useState<'recurring' | 'fixed'>(
    initialSchedule?.scheduledType ? 'fixed' : 'recurring'
  )
  const [recurringType, setRecurringType] = useState<'daily' | 'hourly'>('daily')
  const [fixedType, setFixedType] = useState<'date' | 'time'>(
    initialSchedule?.scheduledType || 'date'
  )
  const [dateValue, setDateValue] = useState(
    initialSchedule?.scheduledValue || ''
  )
  const [timeValue, setTimeValue] = useState(
    initialSchedule?.scheduledType === 'time' ? initialSchedule.scheduledValue || '' : ''
  )

  const handleSave = () => {
    if (scheduleType === 'recurring') {
      onSave({
        type: recurringType === 'daily' ? 'daily' : 'hourly',
        value: recurringType,
      })
    } else {
      onSave({
        type: fixedType === 'date' ? 'fixed-date' : 'fixed-time',
        value: fixedType === 'date' ? dateValue : timeValue,
      })
    }
    onClose()
  }

  const footer = (
    <div className="flex items-center justify-end gap-3">
      <Button variant="secondary" onClick={onClose}>
        Hủy
      </Button>
      <Button variant="primary" onClick={handleSave}>
        Lưu
      </Button>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Hẹn giờ"
      size="sm"
      footer={footer}
    >
      <div className="space-y-6">
        {/* Schedule Type */}
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-3">
            Loại hẹn giờ
          </label>
          <div className="space-y-3">
            <Radio
              label="Lặp lại"
              checked={scheduleType === 'recurring'}
              onChange={() => setScheduleType('recurring')}
            />
            <Radio
              label="Cố định"
              checked={scheduleType === 'fixed'}
              onChange={() => setScheduleType('fixed')}
            />
          </div>
        </div>

        {/* Recurring Options */}
        {scheduleType === 'recurring' && (
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-3">
              Tần suất
            </label>
            <div className="space-y-3">
              <Radio
                label="Hàng ngày"
                checked={recurringType === 'daily'}
                onChange={() => setRecurringType('daily')}
              />
              <Radio
                label="Hàng giờ"
                checked={recurringType === 'hourly'}
                onChange={() => setRecurringType('hourly')}
              />
            </div>
            <p className="mt-3 text-xs text-text-secondary">
              Thông báo sẽ được gửi {recurringType === 'daily' ? 'hàng ngày' : 'hàng giờ'} vào thời điểm đã cài đặt.
            </p>
          </div>
        )}

        {/* Fixed Options */}
        {scheduleType === 'fixed' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-3">
                Loại cố định
              </label>
              <div className="space-y-3">
                <Radio
                  label="Ngày cố định"
                  checked={fixedType === 'date'}
                  onChange={() => setFixedType('date')}
                />
                <Radio
                  label="Giờ cố định"
                  checked={fixedType === 'time'}
                  onChange={() => setFixedType('time')}
                />
              </div>
            </div>

            {fixedType === 'date' && (
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
                  Chọn ngày
                </label>
                <input
                  type="date"
                  value={dateValue}
                  onChange={(e) => setDateValue(e.target.value)}
                  className="w-full h-11 px-4 py-3 bg-white border border-border-light rounded-md text-base text-text-primary focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-apple"
                />
              </div>
            )}

            {fixedType === 'time' && (
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
                  Chọn giờ
                </label>
                <input
                  type="time"
                  value={timeValue}
                  onChange={(e) => setTimeValue(e.target.value)}
                  className="w-full h-11 px-4 py-3 bg-white border border-border-light rounded-md text-base text-text-primary focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-apple"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  )
}

export default ScheduleModal
