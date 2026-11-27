import FormSection from './FormSection.jsx'
import PasswordInput from './PasswordInput.jsx'
import PasswordStrengthIndicator from './PasswordStrengthIndicator.jsx'
import Input from '../ui/Input.jsx'

function RegistrationDetailsFields({
  values,
  errors,
  onChange,
  disabled = false,
}) {
  return (
    <>
      <FormSection
        description="Use the details you want to share when coordinating assistance."
        title="Personal Information"
      >
        <Input
          autoComplete="name"
          disabled={disabled}
          error={errors.fullName}
          label="Full Name"
          name="fullName"
          onChange={onChange}
          required
          value={values.fullName}
        />
        <Input
          autoComplete="email"
          disabled={disabled}
          error={errors.email}
          label="Email Address"
          name="email"
          onChange={onChange}
          required
          type="email"
          value={values.email}
        />
        <Input
          autoComplete="tel"
          disabled={disabled}
          error={errors.phone}
          label="Phone Number"
          name="phone"
          onChange={onChange}
          placeholder="10-digit Indian number"
          required
          type="tel"
          value={values.phone}
        />
        <div className="space-y-3">
          <PasswordInput
            autoComplete="new-password"
            disabled={disabled}
            error={errors.password}
            label="Password"
            minLength={8}
            name="password"
            onChange={onChange}
            required
            value={values.password}
          />
          <PasswordStrengthIndicator password={values.password} />
        </div>
        <PasswordInput
          autoComplete="new-password"
          disabled={disabled}
          error={errors.confirmPassword}
          label="Confirm Password"
          name="confirmPassword"
          onChange={onChange}
          required
          value={values.confirmPassword}
        />
      </FormSection>

      <FormSection
        className="border-t border-border pt-5"
        description="Provide the location where you are based."
        title="Location"
      >
        <Input
          autoComplete="street-address"
          className="sm:col-span-2"
          disabled={disabled}
          error={errors.address}
          label="Address"
          name="address"
          onChange={onChange}
          required
          value={values.address}
        />
        <Input
          autoComplete="address-level2"
          disabled={disabled}
          error={errors.city}
          label="City"
          name="city"
          onChange={onChange}
          required
          value={values.city}
        />
        <Input
          autoComplete="address-level1"
          disabled={disabled}
          error={errors.state}
          label="State"
          name="state"
          onChange={onChange}
          required
          value={values.state}
        />
        <Input
          autoComplete="postal-code"
          disabled={disabled}
          error={errors.pinCode}
          inputMode="numeric"
          label="PIN Code"
          maxLength={6}
          name="pinCode"
          onChange={onChange}
          required
          value={values.pinCode}
        />
      </FormSection>
    </>
  )
}

export default RegistrationDetailsFields
