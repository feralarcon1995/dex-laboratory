import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../../../../hooks/useFavorites';
import TeamCard from '../TeamCard';
import { getTypeColor } from '../../../../utils/typeColors';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import {
  SortableContext,
  rectSortingStrategy,
  useSortable,
  arrayMove
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  GridContainer,
  EmptySlot,
  EmptySlotIcon,
  EmptySlotText,
  DraggableWrapper
} from './TeamGrid.styles';

const SortablePokemonCard = ({ pokemon, index }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: String(pokemon.id) });

  const primaryType = pokemon.types?.[0]?.type?.name || pokemon.types?.[0] || 'normal';
  const primaryColor = getTypeColor(primaryType).border;

  return (
    <DraggableWrapper
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition
      }}
      $primaryColor={primaryColor}
      className={isDragging ? 'is-dragging' : ''}
      {...attributes}
      {...listeners}
    >
      <TeamCard
        pokemon={pokemon}
        slotIndex={index}
        isDragging={isDragging}
      />
    </DraggableWrapper>
  );
};

export const TeamGrid = () => {
  const navigate = useNavigate();
  const { members, reorderTeam } = useFavorites();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 12 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 6 } })
  );

  const handleDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;

    const oldIndex = members.findIndex((pokemon) => String(pokemon.id) === active.id);
    const newIndex = members.findIndex((pokemon) => String(pokemon.id) === over.id);

    if (oldIndex === -1 || newIndex === -1) return;

    reorderTeam(arrayMove(members, oldIndex, newIndex));
  };

  const slots = Array.from({ length: 6 });
  const memberIds = members.map((pokemon) => String(pokemon.id));

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={memberIds} strategy={rectSortingStrategy}>
        <GridContainer>
          {members.map((pokemon, index) => (
            <SortablePokemonCard key={pokemon.id} pokemon={pokemon} index={index} />
          ))}

          {slots.slice(members.length).map((_, index) => (
            <EmptySlot
              key={`empty-${index}`}
              onClick={() => navigate('/')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <EmptySlotIcon>+</EmptySlotIcon>
              <EmptySlotText>Empty Slot</EmptySlotText>
            </EmptySlot>
          ))}
        </GridContainer>
      </SortableContext>
    </DndContext>
  );
};

export default TeamGrid;
