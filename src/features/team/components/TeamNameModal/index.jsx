import React, { useState, useEffect } from 'react';
import Modal from '../../../../components/common/Modal';
import Button from '../../../../components/common/Button';
import {
  FormContainer,
  InputGroup,
  Label,
  StyledInput,
  InfoWrapper,
  ErrorText,
  CharCounter,
  ButtonRow
} from './TeamNameModal.styles';

export const TeamNameModal = ({ isOpen, onClose, onSubmit, initialName = '' }) => {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(initialName);
      setError('');
    }
  }, [isOpen, initialName]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('The team name cannot be empty');
      return;
    }
    if (trimmed.length > 30) {
      setError('The team name cannot exceed 30 characters');
      return;
    }
    onSubmit(trimmed);
    onClose();
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setName(val);
    if (val.trim()) {
      setError('');
    }
  };

  const isMax = name.length > 30;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialName ? 'Rename Team' : 'New Team'} size="sm">
      <FormContainer onSubmit={handleSubmit}>
        <InputGroup>
          <Label htmlFor="team-name-input">Team Name</Label>
          <StyledInput
            id="team-name-input"
            type="text"
            value={name}
            onChange={handleInputChange}
            placeholder="e.g. My Epic Squad"
            autoFocus
          />
          <InfoWrapper>
            {error ? <ErrorText>{error}</ErrorText> : <span />}
            <CharCounter $isMax={isMax}>
              {name.length}/30
            </CharCounter>
          </InfoWrapper>
        </InputGroup>
        <ButtonRow>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={!!error || isMax}>
            Save
          </Button>
        </ButtonRow>
      </FormContainer>
    </Modal>
  );
};

export default TeamNameModal;
