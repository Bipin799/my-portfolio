import React, { useState } from 'react';

// material-ui
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import Fab from '@mui/material/Fab';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// projects-imports
import { useAppTheme } from '../../contexts/theme-context';
import { ColorPreset } from '../../theme/palette';

// assets
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import Settings from '@mui/icons-material/Settings';

const COLOR_OPTIONS: { label: string; value: ColorPreset; color: string }[] = [
  { label: 'Default (Blue)', value: 'default', color: '#1877F2' },
  { label: 'Purple', value: 'purple', color: '#8E33FF' },
  { label: 'Cyan', value: 'cyan', color: '#00B8D9' },
  { label: 'Green', value: 'green', color: '#22C55E' },
  { label: 'Orange', value: 'orange', color: '#FFAB00' },
  { label: 'Red', value: 'red', color: '#FF5630' },
];

interface ToggleOptionProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}

function ToggleOption({ label, selected, onClick, icon }: ToggleOptionProps) {
  return (
    <Stack
      direction="row"
      onClick={onClick}
      sx={{
        alignItems: 'center',
        justifyContent: 'center',
        width: 1,
        p: 2,
        borderRadius: 2,
        cursor: 'pointer',
        border: (theme) => `solid 1px ${theme.palette.divider}`,
        transition: 'all 0.2s ease',
        ...(selected && {
          bgcolor: 'action.selected',
          borderColor: 'primary.main',
        }),
        '&:hover': {
          bgcolor: 'action.hover',
        },
      }}
    >
      {icon}
      <Typography variant="body2" sx={{ ml: icon ? 1 : 0 }}>
        {label}
      </Typography>
    </Stack>
  );
}

export function ThemeCustomizer() {
  const [open, setOpen] = useState(false);
  const {
    mode,
    toggleTheme,
    colorPreset,
    setColorPreset,
    themeWidth,
    setThemeWidth,
    drawerType,
    setDrawerType,
    resetTheme,
  } = useAppTheme();

  const toggleDrawer = () => {
    setOpen(!open);
  };

  return (
    <>
      <Fab
        color="primary"
        aria-label="settings"
        onClick={toggleDrawer}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1000,
          boxShadow: (theme) => theme.shadows[10],
        }}
      >
        <Settings
          sx={{
            animation: 'spin 4s linear infinite',
            '@keyframes spin': {
              '0%': { transform: 'rotate(0deg)' },
              '100%': { transform: 'rotate(360deg)' },
            },
          }}
        />
      </Fab>

      <Drawer
        anchor="right"
        open={open}
        onClose={toggleDrawer}
        sx={{
          '& .MuiDrawer-paper': {
            width: 280,
            p: 3,
            borderTopLeftRadius: 24,
            borderBottomLeftRadius: 24,
          },
        }}
      >
        <Stack
          direction="row"
          sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 3 }}
        >
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Settings
          </Typography>
          <Tooltip title="Reset settings">
            <IconButton onClick={resetTheme} color="primary">
              <RestartAltIcon />
            </IconButton>
          </Tooltip>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {/* Mode Toggle */}
        <Typography variant="subtitle2" sx={{ mb: 2, color: 'text.secondary' }}>
          Mode
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
          <ToggleOption
            label="Light"
            selected={mode === 'light'}
            onClick={() => mode !== 'light' && toggleTheme()}
            icon={<LightModeIcon color={mode === 'light' ? 'primary' : 'inherit'} />}
          />
          <ToggleOption
            label="Dark"
            selected={mode === 'dark'}
            onClick={() => mode !== 'dark' && toggleTheme()}
            icon={<DarkModeIcon color={mode === 'dark' ? 'primary' : 'inherit'} />}
          />
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {/* Color Presets */}
        <Typography variant="subtitle2" sx={{ mb: 2, color: 'text.secondary' }}>
          Primary Color
        </Typography>
        <RadioGroup
          row
          value={colorPreset}
          onChange={(e) => setColorPreset(e.target.value as ColorPreset)}
          sx={{ gap: 2 }}
        >
          {COLOR_OPTIONS.map((option) => (
            <Tooltip key={option.value} title={option.label} placement="top">
              <FormControlLabel
                value={option.value}
                control={
                  <Radio
                    sx={{
                      display: 'none',
                    }}
                  />
                }
                label=""
                sx={{
                  m: 0,
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  bgcolor: option.color,
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  border: (theme) =>
                    colorPreset === option.value
                      ? `solid 4px ${theme.palette.background.paper}`
                      : 'none',
                  boxShadow: () =>
                    colorPreset === option.value ? `0 0 0 2px ${option.color}` : 'none',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    transform: 'scale(1.1)',
                  },
                }}
              />
            </Tooltip>
          ))}
        </RadioGroup>

        <Divider sx={{ mb: 3, mt: 4 }} />

        {/* Theme Width Toggle */}
        <Typography variant="subtitle2" sx={{ mb: 2, color: 'text.secondary' }}>
          Layout Width
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
          <ToggleOption
            label="Fluid"
            selected={themeWidth === 'fluid'}
            onClick={() => setThemeWidth('fluid')}
          />
          <ToggleOption
            label="Boxed"
            selected={themeWidth === 'boxed'}
            onClick={() => setThemeWidth('boxed')}
          />
        </Stack>

        <Divider sx={{ mb: 3, mt: 4 }} />

        {/* Sidebar Drawer Toggle */}
        <Typography variant="subtitle2" sx={{ mb: 2, color: 'text.secondary' }}>
          Sidebar Drawer
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
          <ToggleOption
            label="Default"
            selected={drawerType === 'default'}
            onClick={() => setDrawerType('default')}
          />
          <ToggleOption
            label="Mini"
            selected={drawerType === 'mini'}
            onClick={() => setDrawerType('mini')}
          />
        </Stack>
      </Drawer>
    </>
  );
}
