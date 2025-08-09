import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  gap: 40px;
  justify-content: center;
  align-items: flex-start;
  padding: 40px;
  max-width: 1000px;
  margin: 0 auto;
`;
export const FormWrapper = styled.div`
  flex: 1;
  background: #fff;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
`;
export const Title = styled.h2`
  margin-bottom: 20px;
  font-size: 22px;
  color: #333;
`;
export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;
export const Label = styled.label`
  font-weight: 500;
  color: #555;
`;
export const Input = styled.input`
  padding: 10px;
  border-radius: 5px;
  border: 1px solid #ccc;
  outline: none;
  &:focus {
    border-color: #007bff;
  }
`;
export const Button = styled.button`
  padding: 10px;
  border: none;
  border-radius: 5px;
  background: #007bff;
  color: white;
  font-size: 16px;
  cursor: pointer;
  &:hover {
    background: #0056b3;
  }
`;
export const ErrorMsg = styled.p`
  color: red;
  font-size: 14px;
`;