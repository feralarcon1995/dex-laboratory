import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useGetAllPokemonNamesQuery } from '../../../../api/pokemonApi';
import { formatPokemonName } from '../../../../utils/formatters';
import Combobox from '../../../../components/common/Combobox';
import Button from '../../../../components/common/Button';
import {
  FormContainer,
  DualInputs,
  InputWrapper,
  Label,
  ErrorMsg,
  SubmitWrapper
} from './CompareForm.styles';

const validationSchema = Yup.object().shape({
  pokemonA: Yup.string().required('Select the first Pokémon'),
  pokemonB: Yup.string()
    .required('Select the second Pokémon')
    .notOneOf([Yup.ref('pokemonA')], 'You must choose two different Pokémon')
});

export const CompareForm = ({ initialA = '', initialB = '', onSubmit }) => {
  const { data: allPokemon = [] } = useGetAllPokemonNamesQuery();

  const [searchA, setSearchA] = useState('');
  const [searchB, setSearchB] = useState('');

  useEffect(() => {
    if (initialA) {
      const match = allPokemon.find(p => p.name === initialA.toLowerCase() || p.id.toString() === initialA);
      if (match) setSearchA(formatPokemonName(match.name));
    }
  }, [initialA, allPokemon]);

  useEffect(() => {
    if (initialB) {
      const match = allPokemon.find(p => p.name === initialB.toLowerCase() || p.id.toString() === initialB);
      if (match) setSearchB(formatPokemonName(match.name));
    }
  }, [initialB, allPokemon]);

  const formik = useFormik({
    initialValues: {
      pokemonA: initialA,
      pokemonB: initialB
    },
    validationSchema,
    onSubmit: (values) => {
      onSubmit(values);
    },
    enableReinitialize: true
  });

  const handleSelectPokemon = async (field, item, setSearch) => {
    const selectedName = item.name;
    setSearch(formatPokemonName(selectedName));

    await formik.setFieldValue(field, selectedName);
    formik.setFieldTouched(field, true, false);

    const nextValues = {
      pokemonA: field === 'pokemonA' ? selectedName : formik.values.pokemonA,
      pokemonB: field === 'pokemonB' ? selectedName : formik.values.pokemonB
    };

    if (nextValues.pokemonA && nextValues.pokemonB && nextValues.pokemonA !== nextValues.pokemonB) {
      onSubmit(nextValues);
    }
  };

  const handleClearPokemon = async (field, setSearch) => {
    setSearch('');
    await formik.setFieldValue(field, '');
    formik.setFieldTouched(field, true, false);

    onSubmit({
      pokemonA: field === 'pokemonA' ? '' : formik.values.pokemonA,
      pokemonB: field === 'pokemonB' ? '' : formik.values.pokemonB
    });
  };


  return (
    <FormContainer onSubmit={formik.handleSubmit}>
      <DualInputs>
        <InputWrapper>
          <Label htmlFor="pokemonA">Pokémon Alpha</Label>
          <Combobox
            options={allPokemon}
            value={searchA}
            onChange={(v) => {
              setSearchA(v);
              if (!v.trim()) formik.setFieldValue('pokemonA', '');
            }}
            onSelect={(item) => handleSelectPokemon('pokemonA', item, setSearchA)}
            onClear={() => handleClearPokemon('pokemonA', setSearchA)}
            placeholder="Search by name or ID... (e.g. Pikachu)"
          />
          {formik.touched.pokemonA && formik.errors.pokemonA && (
            <ErrorMsg>{formik.errors.pokemonA}</ErrorMsg>
          )}
        </InputWrapper>

        <InputWrapper>
          <Label htmlFor="pokemonB">Pokémon Beta</Label>
          <Combobox
            options={allPokemon}
            value={searchB}
            onChange={(v) => {
              setSearchB(v);
              if (!v.trim()) formik.setFieldValue('pokemonB', '');
            }}
            onSelect={(item) => handleSelectPokemon('pokemonB', item, setSearchB)}
            onClear={() => handleClearPokemon('pokemonB', setSearchB)}
            placeholder="Search by name or ID... (e.g. Charizard)"
          />
          {formik.touched.pokemonB && formik.errors.pokemonB && (
            <ErrorMsg>{formik.errors.pokemonB}</ErrorMsg>
          )}
        </InputWrapper>
      </DualInputs>

      <SubmitWrapper>
        <Button type="submit" disabled={!formik.isValid || !formik.values.pokemonA || !formik.values.pokemonB}>
          Compare Pokémon
        </Button>
      </SubmitWrapper>
    </FormContainer>
  );
};

export default CompareForm;
