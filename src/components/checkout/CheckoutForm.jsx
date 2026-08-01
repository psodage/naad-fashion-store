const inputClassName =
  'w-full border border-gray-200 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black';

function FormField({ label, name, type = 'text', value, error, onChange, placeholder }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-gray-800">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className={inputClassName}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function CheckoutForm({ formData, errors, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <FormField
            label="Full name"
            name="fullName"
            value={formData.fullName}
            error={errors.fullName}
            onChange={onChange}
            placeholder="John Doe"
          />
        </div>
        <FormField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          error={errors.email}
          onChange={onChange}
          placeholder="you@example.com"
        />
        <FormField
          label="Phone"
          name="phone"
          type="tel"
          value={formData.phone}
          error={errors.phone}
          onChange={onChange}
          placeholder="9876543210"
        />
        <div className="sm:col-span-2">
          <FormField
            label="Address"
            name="address"
            value={formData.address}
            error={errors.address}
            onChange={onChange}
            placeholder="Street, building, landmark"
          />
        </div>
        <FormField
          label="City"
          name="city"
          value={formData.city}
          error={errors.city}
          onChange={onChange}
          placeholder="Mumbai"
        />
        <FormField
          label="State"
          name="state"
          value={formData.state}
          error={errors.state}
          onChange={onChange}
          placeholder="Maharashtra"
        />
        <FormField
          label="Pincode"
          name="pincode"
          value={formData.pincode}
          error={errors.pincode}
          onChange={onChange}
          placeholder="400001"
        />
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium text-gray-800">Payment method</legend>
        <div className="space-y-2">
          {[
            { id: 'cod', label: 'Cash on Delivery' },
            { id: 'upi', label: 'UPI (Pay on delivery)' },
          ].map((method) => (
            <label
              key={method.id}
              className="flex cursor-pointer items-center gap-3 border border-gray-200 px-4 py-3 text-sm transition-colors has-[:checked]:border-black"
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method.id}
                checked={formData.paymentMethod === method.id}
                onChange={onChange}
              />
              {method.label}
            </label>
          ))}
        </div>
        {errors.paymentMethod && (
          <p className="mt-2 text-xs text-red-600" role="alert">
            {errors.paymentMethod}
          </p>
        )}
      </fieldset>

      <button
        type="submit"
        className="w-full bg-black px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800"
      >
        Place Order
      </button>
    </form>
  );
}

export default CheckoutForm;
