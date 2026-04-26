import type { FormEvent } from 'react';
import styled from 'styled-components';

const Page = styled.main`
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 1.5rem;
  background: #f6f7f9;
  color: #1a1a1a;
`;

const LoginPanel = styled.section`
  width: min(100%, 380px);
  border: 1px solid #d9dee7;
  border-radius: 8px;
  background: #ffffff;
  padding: 2rem;
  box-shadow: 0 18px 48px rgb(22 29 37 / 10%);
`;

const Title = styled.h1`
  margin: 0;
  font-size: 1.75rem;
  line-height: 1.2;
`;

const Description = styled.p`
  margin: 0.5rem 0 1.5rem;
  color: #5b6472;
  line-height: 1.5;
`;

const Form = styled.form`
  display: grid;
  gap: 1rem;
`;

const Field = styled.label`
  display: grid;
  gap: 0.4rem;
  font-size: 0.9rem;
  font-weight: 600;
`;

const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #c9d1dc;
  border-radius: 6px;
  padding: 0.75rem 0.85rem;
  color: #1a1a1a;
  font: inherit;

  &:focus {
    border-color: #2f6fed;
    box-shadow: 0 0 0 3px rgb(47 111 237 / 16%);
    outline: none;
  }
`;

const Button = styled.button`
  border: 0;
  border-radius: 6px;
  background: #1f5ec2;
  color: #ffffff;
  cursor: pointer;
  font: inherit;
  font-weight: 700;
  padding: 0.8rem 1rem;

  &:hover {
    background: #184c9e;
  }

  &:focus-visible {
    outline: 3px solid rgb(47 111 237 / 28%);
    outline-offset: 2px;
  }
`;

const ErrorMessage = styled.p`
  margin: 0 auto;
  color: #b42318;
  font-size: 0.9rem;
`;

export function App() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '').trim();
    const password = String(form.get('password') ?? '').trim();
    const error = event.currentTarget.querySelector('[data-login-error]');

    if (!email || !password) {
      error?.removeAttribute('hidden');
      return;
    }

    sessionStorage.setItem('dls-demo-authenticated', 'true');
    window.location.assign('http://127.0.0.1:6007/');
  }

  return (
    <Page>
      <LoginPanel aria-labelledby="login-title">
        <Title id="login-title">DLS Accordion</Title>
        <Description>Sign in to open the component workspace.</Description>

        <Form onSubmit={handleSubmit}>
          <Field>
            Email
            <Input name="email" type="email" autoComplete="email" required />
          </Field>

          <Field>
            Password
            <Input name="password" type="password" autoComplete="current-password" required />
          </Field>

          <ErrorMessage data-login-error hidden>
            Enter both email and password.
          </ErrorMessage>

          <Button type="submit">Open MyBook</Button>
        </Form>
      </LoginPanel>
    </Page>
  );
}
