import React from 'react';
import { Box, Typography } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows, opacity } from '../../styles/theme';

export const ChatInput = ({ value, onChange, onKeyPress, disabled, placeholder }) => {
  return (
    <Box
      sx={{
        padding: `${spacing.md} ${spacing.lg}`,
        borderTop: `${borders.thin} solid ${colors.primary}`,
        backgroundColor: `rgba(0, 255, 65, ${opacity.veryLow / 6})`,
        display: 'flex',
        gap: spacing.sm,
        alignItems: 'center',
      }}
    >
      <Typography
        sx={{
          color: colors.userColor,
          fontSize: fontSizes.base,
          fontFamily: fonts.primary,
          fontWeight: 'bold',
          textShadow: `0 0 5px ${colors.userColor}`,
        }}
      >
        USER:
      </Typography>
      <Box
        component="input"
        value={value}
        onChange={onChange}
        onKeyPress={onKeyPress}
        disabled={disabled}
        placeholder={placeholder}
        sx={{
          flex: 1,
          backgroundColor: 'transparent',
          border: `${borders.thin} solid ${colors.primary}`,
          borderRadius: borders.radius.small,
          padding: `8px 12px`,
          outline: 'none',
          color: colors.primary,
          fontFamily: fonts.primary,
          fontSize: fontSizes.base,
          textShadow: shadows.text,
          caretColor: colors.primary,
          '&::placeholder': {
            color: `rgba(0, 255, 65, ${opacity.veryLow})`,
          },
          '&:disabled': {
            opacity: opacity.low,
            cursor: 'not-allowed',
          },
        }}
      />
    </Box>
  );
};
