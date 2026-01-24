import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import Modal from '../../../../components/ui/Modal'
import Button from '../../../../components/ui/Button'
import Input from '../../../../components/ui/Input'
import Select from '../../../../components/ui/Select'
import FormGroup from '../../../../components/ui/FormGroup'

interface App {
  id: string
  name: string
  playStoreLink: string
  imageUrl?: string
  status: 'active' | 'inactive' | 'suspended'
  cardPrefix?: string
  note?: string
}

interface EditAppModalProps {
  isOpen: boolean
  onClose: () => void
  app: App | null
  onSubmit: (data: {
    id: string
    name: string
    playStoreLink: string
    status: 'active' | 'inactive' | 'suspended'
    cardPrefix?: string
    note?: string
    imageUrl?: string
  }) => void
}

const EditAppModal: React.FC<EditAppModalProps> = ({
  isOpen,
  onClose,
  app,
  onSubmit,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm({
    defaultValues: {
      name: '',
      playStoreLink: '',
      status: 'active' as 'active' | 'inactive' | 'suspended',
      cardPrefix: '',
      note: '',
      imageUrl: '',
    },
  })

  useEffect(() => {
    if (app) {
      reset({
        name: app.name,
        playStoreLink: app.playStoreLink,
        status: app.status,
        cardPrefix: app.cardPrefix || '',
        note: app.note || '',
        imageUrl: app.imageUrl || '',
      })
    }
  }, [app, reset])

  const handlePlayStoreLinkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const link = e.target.value
    setValue('playStoreLink', link)
  }

  const onFormSubmit = (data: any) => {
    if (app) {
      onSubmit({
        id: app.id,
        name: data.name,
        playStoreLink: data.playStoreLink,
        status: data.status,
        cardPrefix: data.cardPrefix || undefined,
        note: data.note || undefined,
        imageUrl: data.imageUrl || undefined,
      })
      onClose()
    }
  }

  if (!app) return null

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Chỉnh sửa app"
      size="md"
      footer={
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Hủy
          </Button>
          <Button variant="primary" onClick={handleSubmit(onFormSubmit)}>
            Lưu thay đổi
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        <FormGroup
          label="Link Play Store"
          required
          error={errors.playStoreLink?.message}
          helperText="Nhập link đầy đủ từ Play Store"
        >
          <Input
            type="url"
            placeholder="https://play.google.com/store/apps/details?id=..."
            {...register('playStoreLink', {
              required: 'Link Play Store là bắt buộc',
              pattern: {
                value: /^https:\/\/play\.google\.com\/store\/apps\/details/,
                message: 'Link phải là link Play Store hợp lệ',
              },
              onChange: handlePlayStoreLinkChange,
            })}
          />
        </FormGroup>

        <FormGroup
          label="Tên app"
          required
          error={errors.name?.message}
        >
          <Input
            type="text"
            placeholder="Tên ứng dụng"
            {...register('name', {
              required: 'Tên app là bắt buộc',
            })}
          />
        </FormGroup>

        <FormGroup
          label="Trạng thái"
          required
          error={errors.status?.message}
        >
          <Select
            {...register('status', {
              required: 'Trạng thái là bắt buộc',
            })}
            options={[
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
              { value: 'suspended', label: 'Suspended' },
            ]}
          />
        </FormGroup>

        <FormGroup
          label="Đầu thẻ dễ bắn"
          error={errors.cardPrefix?.message}
          helperText="Ví dụ: 4111, 5555"
        >
          <Input
            type="text"
            placeholder="4111"
            maxLength={4}
            {...register('cardPrefix', {
              pattern: {
                value: /^\d{4}$/,
                message: 'Đầu thẻ phải là 4 chữ số',
              },
            })}
          />
        </FormGroup>

        <FormGroup
          label="Ghi chú"
          error={errors.note?.message}
        >
          <Input
            type="textarea"
            placeholder="Ghi chú về app..."
            rows={3}
            {...register('note')}
          />
        </FormGroup>
      </form>
    </Modal>
  )
}

export default EditAppModal
