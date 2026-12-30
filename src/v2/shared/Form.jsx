import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import config from '../../config';
import Arrow from './Arrow';

const FIELDS = ['name', 'email', 'subject', 'message'];
const AUTOCOMPLETE = { name: 'name', email: 'email' };

const validate = (values) => {
    const errors = {};
    for (const field of FIELDS) if (!values[field].trim()) errors[field] = 'required';
    if (!errors.email && !/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = 'badEmail';
    if (!errors.message && values.message.trim().length < 10) errors.message = 'short';
    return errors;
};

const Form = ({ subject = '' }) => {
    const { t } = useTranslation();
    const formRef = useRef(null);
    const [values, setValues] = useState({
        name: '',
        email: '',
        subject,
        message: '',
    });
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');

    const change = ({ target: { name, value } }) => {
        setValues((old) => ({ ...old, [name]: value }));
        setErrors((old) => ({ ...old, [name]: undefined }));
    };

    const submit = async (event) => {
        event.preventDefault();
        const found = validate(values);
        setErrors(found);
        const first = FIELDS.find((field) => found[field]);
        if (first) {
            formRef.current.elements[first].focus();
            return;
        }

        setStatus('sending');
        const body = new FormData();
        for (const field of FIELDS) body.append(config.googleForm.entryIds[field], values[field].trim());
        try {
            // Google Forms gives an unreadable reply (no-cors), so only network failures are detectable.
            await fetch(config.googleForm.actionUrl, { method: 'POST', mode: 'no-cors', body });
            setStatus('sent');
            setValues({ name: '', email: '', subject: '', message: '' });
        } catch {
            setStatus('failed');
        }
    };

    return (
        <form className="mv-form" ref={formRef} onSubmit={submit} noValidate>
            {FIELDS.map((field) => {
                const Tag = field === 'message' ? 'textarea' : 'input';
                return (
                    <div key={field} className={`mv-field mv-field-${field}`}>
                        <label htmlFor={`v2-${field}`}>{t(`v2.contact.${field}`)}</label>
                        <Tag
                            id={`v2-${field}`}
                            name={field}
                            value={values[field]}
                            onChange={change}
                            autoComplete={AUTOCOMPLETE[field]}
                            required
                            aria-invalid={Boolean(errors[field])}
                            aria-describedby={errors[field] ? `v2-${field}-error` : undefined}
                            {...(field === 'message' ? { rows: 6 } : { type: field === 'email' ? 'email' : 'text' })}
                        />
                        {errors[field] && <p id={`v2-${field}-error`} className="mv-error">{t(`v2.contact.${errors[field]}`)}</p>}
                    </div>
                );
            })}
            <button type="submit" className="mv-button" disabled={status === 'sending'}>
                {t(status === 'sending' ? 'v2.contact.sending' : 'v2.contact.send')} <Arrow />
            </button>
            <p role="status" className={`mv-status mv-status-${status}`}>
                {status === 'sent' && t('v2.contact.sent')}
                {status === 'failed' && t('v2.contact.failed', { email: t('footer.email') })}
            </p>
        </form>
    );
};

export default Form;
