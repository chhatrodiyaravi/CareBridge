import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useDemoSession } from '../../context/DemoSessionContext.jsx'
import {
  submitVolunteerApplication,
  updateVolunteerAvailability,
} from '../../services/volunteerService.js'
import { useVolunteerDemo } from '../../context/VolunteerDemoContext.jsx'
import DashboardPageContent from '../../components/user-dashboard/DashboardPageContent.jsx'
import ApiState from '../../components/common/ApiState.jsx'
import ProfileImageEditor from '../../components/common/ProfileImageEditor.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Input from '../../components/ui/Input.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import Textarea from '../../components/ui/Textarea.jsx'
import VolunteerReviews from '../../components/reviews/VolunteerReviews.jsx'
import {
  deleteProfileImage,
  uploadProfileImage,
} from '../../services/uploadService.js'

const categories = [
  { value: 'grocery', label: 'Grocery Assistance' },
  { value: 'transportation', label: 'Transportation' },
  { value: 'elderly-care', label: 'Elderly Care' },
  { value: 'other', label: 'Other Community Help' },
]
const days = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

function VolunteerProfilePage() {
  const { user, refreshSession } = useDemoSession()
  const {
    profile,
    applicationStatus,
    applicationDetails,
    updateProfile,
    loading,
    error,
    refresh,
  } = useVolunteerDemo()
  const [values, setValues] = useState({
    bio: '',
    skills: [],
    city: user?.city || '',
    state: user?.state || '',
    pinCode: user?.pincode || '',
    days: [],
    timeSlots: [],
  })
  const [errors, setErrors] = useState({})
  const [isSaving, setIsSaving] = useState(false)

  async function handleProfileImageUpload(file) {
    await uploadProfileImage(file)
    await refreshSession()
    await refresh()
  }

  async function handleProfileImageDelete() {
    await deleteProfileImage()
    await refreshSession()
    await refresh()
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (profile) {
        setValues({
          bio: profile.introduction,
          skills: profile.categories,
          city: profile.city,
          state: profile.state,
          pinCode: profile.pinCode,
          days: profile.availabilityData.days,
          timeSlots: profile.availabilityData.timeSlots,
        })
      }
    }, 0)
    return () => window.clearTimeout(timer)
  }, [profile])

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function toggleValue(field, value) {
    setValues((current) => ({
      ...current,
      [field]: current[field].includes(value)
        ? current[field].filter((item) => item !== value)
        : [...current[field], value],
    }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (values.bio.trim().length < 10) {
      nextErrors.bio = 'Enter at least 10 characters.'
    }
    if (values.skills.length === 0) {
      nextErrors.skills = 'Select at least one assistance category.'
    }
    if (!values.city.trim()) nextErrors.city = 'Enter a city.'
    if (!values.state.trim()) nextErrors.state = 'Enter a state.'
    if (!/^\d{6}$/.test(values.pinCode.trim())) {
      nextErrors.pinCode = 'Enter a 6-digit PIN code.'
    }
    if (values.days.length === 0) {
      nextErrors.days = 'Select at least one available day.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      toast.error('Please correct the highlighted fields.')
      return
    }

    setIsSaving(true)
    try {
      if (profile) {
        await updateProfile({
          introduction: values.bio.trim(),
          categories: values.skills,
          city: values.city.trim(),
          state: values.state.trim(),
          pinCode: values.pinCode.trim(),
          availabilityData: {
            days: values.days,
            timeSlots: values.timeSlots,
          },
        })
      } else {
        await submitVolunteerApplication({
          bio: values.bio.trim(),
          skills: values.skills,
          serviceLocation: {
            city: values.city.trim(),
            state: values.state.trim(),
            pincode: values.pinCode.trim(),
          },
        })
        await updateVolunteerAvailability({
          days: values.days,
          timeSlots: values.timeSlots,
        })
        await refresh()
      }
      toast.success(
        profile
          ? 'Your volunteer profile has been updated.'
          : 'Your application has been submitted for review.',
      )
    } catch (requestError) {
      toast.error(requestError.message)
    } finally {
      setIsSaving(false)
    }
  }

  if (loading || error) {
    return (
      <DashboardPageContent>
        <ApiState error={error} loading={loading} onRetry={refresh} />
      </DashboardPageContent>
    )
  }

  if (applicationStatus === 'pending') {
    return (
      <DashboardPageContent className="max-w-3xl">
        <SectionHeading
          title="Volunteer Application"
          description="Your application has been submitted."
        />
        <Card className="flex items-center gap-4" padding="md">
          <ProfileImageEditor
            imageUrl={user?.profileImage?.url || ''}
            name={user?.name || ''}
            onDelete={handleProfileImageDelete}
            onUpload={handleProfileImageUpload}
          />
        </Card>
        <Card padding="lg">
          <h2 className="font-semibold text-main-text">
            Awaiting administrator review
          </h2>
          <p className="mt-2 text-sm leading-6 text-secondary-text">
            Your application was submitted
            {applicationDetails?.applicationSubmittedAt
              ? ` on ${new Date(applicationDetails.applicationSubmittedAt).toLocaleDateString()}`
              : ''}
            . Approved volunteers can access service requests.
          </p>
        </Card>
      </DashboardPageContent>
    )
  }

  return (
    <DashboardPageContent className="max-w-5xl">
      <SectionHeading
        title="My Volunteer Profile"
        description={
          profile
            ? 'Manage the volunteer application details and service availability.'
            : 'Complete the volunteer application for administrator review.'
        }
      />
      <Card className="flex items-center gap-4" padding="md">
        <ProfileImageEditor
          imageUrl={
            profile?.profileImage?.url || user?.profileImage?.url || ''
          }
          name={user?.name || ''}
          onDelete={handleProfileImageDelete}
          onUpload={handleProfileImageUpload}
        />
        <div>
          <h2 className="font-semibold text-main-text">{user?.name}</h2>
          <p className="text-sm text-secondary-text">{user?.email}</p>
          <p className="mt-1 text-xs text-secondary-text">
            Account name and contact details are managed in your account
            settings.
          </p>
        </div>
      </Card>
      {profile && <VolunteerReviews volunteerId={profile.userId} />}
      <Card as="form" noValidate onSubmit={handleSubmit}>
        {applicationStatus === 'rejected' && applicationDetails?.rejectionReason && (
          <p className="mb-5 rounded-control border border-border bg-background p-3 text-sm text-secondary-text">
            Previous review: {applicationDetails.rejectionReason}
          </p>
        )}
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            error={errors.city}
            label="Service Area City"
            name="city"
            onChange={handleChange}
            required
            value={values.city}
          />
          <Input
            error={errors.state}
            label="Service Area State"
            name="state"
            onChange={handleChange}
            required
            value={values.state}
          />
          <Input
            error={errors.pinCode}
            inputMode="numeric"
            label="Service Area PIN Code"
            maxLength={6}
            name="pinCode"
            onChange={handleChange}
            required
            value={values.pinCode}
          />
          <Textarea
            className="sm:col-span-2"
            error={errors.bio}
            label="Short Introduction"
            maxLength={2000}
            name="bio"
            onChange={handleChange}
            required
            rows={4}
            value={values.bio}
          />
        </div>
        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-main-text">
            Assistance Categories
          </legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {categories.map((category) => (
              <label
                className="flex min-h-11 items-center gap-2 rounded-control border border-border px-3 text-sm text-main-text"
                key={category.value}
              >
                <input
                  checked={values.skills.includes(category.value)}
                  disabled={isSaving}
                  onChange={() => toggleValue('skills', category.value)}
                  type="checkbox"
                />
                {category.label}
              </label>
            ))}
          </div>
          {errors.skills && (
            <p className="mt-2 text-sm text-red-700" role="alert">
              {errors.skills}
            </p>
          )}
        </fieldset>
        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-main-text">
            Available Days
          </legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {days.map((day) => (
              <label
                className="flex min-h-11 items-center gap-2 rounded-control border border-border px-3 text-sm text-main-text"
                key={day}
              >
                <input
                  checked={values.days.includes(day)}
                  disabled={isSaving}
                  onChange={() => toggleValue('days', day)}
                  type="checkbox"
                />
                {day}
              </label>
            ))}
          </div>
          {errors.days && (
            <p className="mt-2 text-sm text-red-700" role="alert">
              {errors.days}
            </p>
          )}
        </fieldset>
        <Button
          className="mt-7"
          loading={isSaving}
          loadingLabel={profile ? 'Saving profile' : 'Submitting application'}
          type="submit"
        >
          {profile ? 'Save Volunteer Profile' : 'Submit Application'}
        </Button>
      </Card>
    </DashboardPageContent>
  )
}

export default VolunteerProfilePage
