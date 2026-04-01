import React from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows, opacity, gradients } from '../../styles/theme';
import { keyframes } from '@mui/system';
import { CV_DATA } from '../../utils/constants';

export const CVWindow = ({ currentPath, onClose }) => {
  const fadeIn = keyframes`
    0% { opacity: 0; }
    100% { opacity: 1; }
  `;

  return (
    <>
      {/* Overlay */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.65)',
          zIndex: 1999,
        }}
      />

      {/* Ventana CV */}
      <Box
        sx={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '85%',
          maxWidth: '1000px',
          height: '85%',
          maxHeight: '800px',
          background: gradients.scanlines,
          border: `${borders.thick} solid ${colors.primary}`,
          borderRadius: borders.radius.large,
          boxShadow: `inset 0 0 50px rgba(0, 255, 65, ${opacity.veryLow}), 0 0 40px rgba(0, 255, 65, 0.6)`,
          zIndex: 2000,
          display: 'flex',
          flexDirection: 'column',
          animation: `${fadeIn} 0.3s ease-out`,
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: `${spacing.md} ${spacing.lg}`,
            borderBottom: `${borders.thin} solid ${colors.primary}`,
            backgroundColor: `rgba(0, 255, 65, ${opacity.veryLow / 3})`,
          }}
        >
          <Typography
            sx={{
              color: colors.primary,
              fontSize: fontSizes.large,
              fontFamily: fonts.primary,
              fontWeight: 'bold',
              textShadow: shadows.text,
            }}
          >
            [{currentPath}\\CV.EXE]
          </Typography>
          <IconButton
            onClick={onClose}
            sx={{
              color: colors.primary,
              fontSize: fontSizes.huge,
              fontWeight: 'bold',
              width: '40px',
              height: '40px',
              '&:hover': { transform: 'scale(0.9)' },
              transition: 'transform 0.2s ease',
            }}
          >
            ✕
          </IconButton>
        </Box>

        {/* Contenido del CV */}
        <Box
          sx={{
            flex: 1,
            overflowY: 'auto',
            padding: spacing.xl,
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.lg,
            '&::-webkit-scrollbar': { width: '10px' },
            '&::-webkit-scrollbar-track': { background: colors.background },
            '&::-webkit-scrollbar-thumb': { background: colors.primary, borderRadius: borders.radius.small },
          }}
        >
          {/* Información Personal */}
          <Box>
            <Typography
              sx={{
                color: colors.primary,
                fontSize: fontSizes.huge,
                fontFamily: fonts.primary,
                fontWeight: 'bold',
                textShadow: shadows.textStrong,
                marginBottom: spacing.sm,
                textAlign: 'center',
              }}
            >
              ═══════════════════════════════
            </Typography>
            <Typography
              sx={{
                color: colors.primary,
                fontSize: fontSizes.xlarge,
                fontFamily: fonts.primary,
                fontWeight: 'bold',
                textShadow: shadows.text,
                textAlign: 'center',
                marginBottom: spacing.xs,
              }}
            >
              {CV_DATA.personalInfo.name}
            </Typography>
            <Typography
              sx={{
                color: colors.primary,
                fontSize: fontSizes.medium,
                fontFamily: fonts.primary,
                textShadow: shadows.text,
                textAlign: 'center',
                marginBottom: spacing.md,
                opacity: opacity.high,
              }}
            >
              {CV_DATA.personalInfo.title}
            </Typography>
            <Typography
              sx={{
                color: colors.primary,
                fontSize: fontSizes.huge,
                fontFamily: fonts.primary,
                fontWeight: 'bold',
                textShadow: shadows.textStrong,
                marginBottom: spacing.lg,
                textAlign: 'center',
              }}
            >
              ═══════════════════════════════
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: spacing.xl, flexWrap: 'wrap' }}>
              <Typography sx={{ color: colors.primary, fontSize: fontSizes.small, fontFamily: fonts.primary }}>
                ✉ {CV_DATA.personalInfo.email}
              </Typography>
              <Typography sx={{ color: colors.primary, fontSize: fontSizes.small, fontFamily: fonts.primary }}>
                ☎ {CV_DATA.personalInfo.phone}
              </Typography>
              <Typography sx={{ color: colors.primary, fontSize: fontSizes.small, fontFamily: fonts.primary }}>
                ⌂ {CV_DATA.personalInfo.location}
              </Typography>
            </Box>
          </Box>

          {/* Skills */}
          <Box>
            <Typography
              sx={{
                color: colors.primary,
                fontSize: fontSizes.large,
                fontFamily: fonts.primary,
                fontWeight: 'bold',
                textShadow: shadows.text,
                marginBottom: spacing.sm,
                borderBottom: `2px solid ${colors.primary}`,
                paddingBottom: spacing.xs,
              }}
            >
              &gt; HABILIDADES TÉCNICAS
            </Typography>

            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: spacing.md }}>
              {['frontend', 'backend', 'databases', 'others'].map((skillType) => (
                <Box key={skillType}>
                  <Typography sx={{ color: colors.primary, fontSize: fontSizes.base, fontFamily: fonts.primary, fontWeight: 'bold', marginBottom: spacing.xs }}>
                    • {skillType.charAt(0).toUpperCase() + skillType.slice(1)}:
                  </Typography>
                  <Typography sx={{ color: colors.primary, fontSize: fontSizes.small, fontFamily: fonts.primary, paddingLeft: spacing.md, opacity: opacity.high }}>
                    {CV_DATA.skills[skillType].join(', ')}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Experiencia Laboral */}
          <Box>
            <Typography
              sx={{
                color: colors.primary,
                fontSize: fontSizes.large,
                fontFamily: fonts.primary,
                fontWeight: 'bold',
                textShadow: shadows.text,
                marginBottom: spacing.sm,
                borderBottom: `2px solid ${colors.primary}`,
                paddingBottom: spacing.xs,
              }}
            >
              &gt; EXPERIENCIA LABORAL
            </Typography>

            {CV_DATA.experience.map((exp, index) => (
              <Box key={index} sx={{ marginBottom: spacing.md }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <Typography
                    sx={{
                      color: colors.primary,
                      fontSize: fontSizes.base,
                      fontFamily: fonts.primary,
                      fontWeight: 'bold',
                      textShadow: shadows.text,
                    }}
                  >
                    • {exp.position} - {exp.company}
                  </Typography>
                  {exp.period && (
                    <Typography sx={{ color: colors.primary, fontSize: fontSizes.small, fontFamily: fonts.primary, opacity: opacity.medium }}>
                      [{exp.period}]
                    </Typography>
                  )}
                </Box>
                {exp.location && (
                  <Typography sx={{ color: colors.primary, fontSize: fontSizes.tiny, fontFamily: fonts.primary, opacity: opacity.medium, paddingLeft: spacing.md }}>
                    {exp.location}
                  </Typography>
                )}
                <Box sx={{ paddingLeft: spacing.lg, marginTop: spacing.xs }}>
                  {exp.responsibilities.map((resp, idx) => (
                    <Typography key={idx} sx={{ color: colors.primary, fontSize: fontSizes.small, fontFamily: fonts.primary, opacity: opacity.high, marginBottom: spacing.xs }}>
                      - {resp}
                    </Typography>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>

          {/* Educación */}
          <Box>
            <Typography
              sx={{
                color: colors.primary,
                fontSize: fontSizes.large,
                fontFamily: fonts.primary,
                fontWeight: 'bold',
                textShadow: shadows.text,
                marginBottom: spacing.sm,
                borderBottom: `2px solid ${colors.primary}`,
                paddingBottom: spacing.xs,
              }}
            >
              &gt; EDUCACIÓN
            </Typography>

            {CV_DATA.education.map((edu, index) => (
              <Typography key={index} sx={{ color: colors.primary, fontSize: fontSizes.small, fontFamily: fonts.primary, marginBottom: spacing.xs, paddingLeft: spacing.md, opacity: opacity.high }}>
                • {edu}
              </Typography>
            ))}
          </Box>

          {/* Certificados */}
          <Box>
            <Typography
              sx={{
                color: colors.primary,
                fontSize: fontSizes.large,
                fontFamily: fonts.primary,
                fontWeight: 'bold',
                textShadow: shadows.text,
                marginBottom: spacing.sm,
                borderBottom: `2px solid ${colors.primary}`,
                paddingBottom: spacing.xs,
              }}
            >
              &gt; CERTIFICADOS
            </Typography>

            {CV_DATA.certificates.map((cert, index) => (
              <Box key={index} sx={{ marginBottom: spacing.xs, paddingLeft: spacing.md }}>
                <Typography sx={{ color: colors.primary, fontSize: fontSizes.small, fontFamily: fonts.primary, opacity: opacity.high }}>
                  • {cert.name} - {cert.issuer} ({cert.year})
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Idiomas */}
          <Box>
            <Typography
              sx={{
                color: colors.primary,
                fontSize: fontSizes.large,
                fontFamily: fonts.primary,
                fontWeight: 'bold',
                textShadow: shadows.text,
                marginBottom: spacing.sm,
                borderBottom: `2px solid ${colors.primary}`,
                paddingBottom: spacing.xs,
              }}
            >
              &gt; IDIOMAS
            </Typography>

            <Typography sx={{ color: colors.primary, fontSize: fontSizes.small, fontFamily: fonts.primary, paddingLeft: spacing.md, opacity: opacity.high }}>
              • {CV_DATA.languages.join(' • ')}
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
};