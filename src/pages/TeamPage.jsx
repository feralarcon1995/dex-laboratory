import React, { useState } from 'react';
import { useFavorites } from '../hooks/useFavorites';
import { useToast } from '../hooks/useToast';
import PageSEO from '../seo/PageSEO';
import { seoConfig } from '../seo/seoConfig';
import TeamGrid from '../features/team/components/TeamGrid';
import TeamPanel from '../features/team/components/TeamPanel';
import TeamNameModal from '../features/team/components/TeamNameModal';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import {
  PageContainer,
  ControlHeader,
  TeamInfo,
  ActiveTeamTitle,
  TeamActions,
  StyledSelect,
  CapacityContainer,
  CapacityLabel,
  CapacityBar,
  CapacityProgress,
  ContentLayout,
  GridSection,
  PanelSection,
  SectionActions,
  SectionTitle
} from './TeamPage.styles';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.3 } }
};

export const TeamPage = () => {
  const {
    allTeams,
    activeTeamId,
    activeTeam,
    count,
    createTeam,
    renameTeam,
    deleteTeam,
    setActiveTeam,
    clearTeam
  } = useFavorites();

  const { showToast } = useToast();

  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    mode: 'create',
    initialName: '',
    onSubmit: () => {}
  });
  const [clearModalOpen, setClearModalOpen] = useState(false);

  const handleSelectChange = (e) => {
    setActiveTeam(e.target.value);
  };

  const openCreateModal = () => {
    setModalConfig({
      isOpen: true,
      mode: 'create',
      initialName: '',
      onSubmit: (name) => {
        createTeam(name);
        showToast(`Team "${name}" created successfully.`, 'success');
      }
    });
  };

  const openRenameModal = () => {
    setModalConfig({
      isOpen: true,
      mode: 'rename',
      initialName: activeTeam.name,
      onSubmit: (name) => {
        renameTeam(activeTeamId, name);
        showToast(`Team renamed to "${name}".`, 'success');
      }
    });
  };

  const handleDeleteClick = () => {
    if (allTeams.length <= 1 && activeTeam.members.length === 0) {
      showToast('Cannot delete the only available team.', 'error');
      return;
    }
    const name = activeTeam.name;
    deleteTeam(activeTeamId);
    showToast(`Team "${name}" deleted.`, 'warning');
  };

  const handleClearClick = () => {
    setClearModalOpen(true);
  };

  const confirmClearTeam = () => {
    clearTeam(activeTeamId);
    showToast('Team slots cleared.', 'warning');
    setClearModalOpen(false);
  };

  return (
    <PageContainer
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <PageSEO title={seoConfig.team.title} description={seoConfig.team.description} />

      <ControlHeader>
        <TeamInfo>
          <ActiveTeamTitle>{activeTeam.name}</ActiveTeamTitle>
          <TeamActions>
            <StyledSelect value={activeTeamId} onChange={handleSelectChange} aria-label="Select active team">
              {allTeams.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.members.length}/6)
                </option>
              ))}
            </StyledSelect>
            <Button size="sm" onClick={openRenameModal}>
              Rename
            </Button>
            <Button size="sm" variant="danger" onClick={handleDeleteClick}>
              Delete
            </Button>
            <Button size="sm" variant="secondary" onClick={openCreateModal}>
              New Team
            </Button>
          </TeamActions>
        </TeamInfo>

        <CapacityContainer>
          <CapacityLabel>
            <span>Capacity</span>
            <span>{count} / 6</span>
          </CapacityLabel>
          <CapacityBar>
            <CapacityProgress $count={count} />
          </CapacityBar>
        </CapacityContainer>
      </ControlHeader>

      <ContentLayout>
        <GridSection>
          <SectionActions>
            <SectionTitle>Team Members</SectionTitle>
            {count > 0 && (
              <Button size="sm" variant="secondary" onClick={handleClearClick}>
                Clear Team
              </Button>
            )}
          </SectionActions>
          <TeamGrid />
        </GridSection>

        <PanelSection>
          <TeamPanel />
        </PanelSection>
      </ContentLayout>

      <TeamNameModal
        isOpen={modalConfig.isOpen}
        onClose={() => setModalConfig((prev) => ({ ...prev, isOpen: false }))}
        onSubmit={modalConfig.onSubmit}
        initialName={modalConfig.initialName}
      />

      <Modal
        isOpen={clearModalOpen}
        onClose={() => setClearModalOpen(false)}
        title="Clear Team"
        size="sm"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
            This will remove all Pokémon from the active team. You can add them back later, but the current lineup will be lost.
          </p>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <Button type="button" variant="secondary" onClick={() => setClearModalOpen(false)}>
              Cancel
            </Button>
            <Button type="button" variant="danger" onClick={confirmClearTeam}>
              Clear Team
            </Button>
          </div>
        </div>
      </Modal>
    </PageContainer>
  );
};

export default TeamPage;