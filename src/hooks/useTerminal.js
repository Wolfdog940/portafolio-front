import { useState } from 'react';
import { COMMANDS, DIRECTORIES, SYSTEM_INFO, PATHS } from '../utils/constants';

export const useTerminal = () => {
  const [currentPath, setCurrentPath] = useState(PATHS.system);
  const [commandHistory, setCommandHistory] = useState([]);
  const [currentCommand, setCurrentCommand] = useState('');
  const [waitingForChatConfirm, setWaitingForChatConfirm] = useState(false);
  const [waitingForCVConfirm, setWaitingForCVConfirm] = useState(false);
  const [waitingForGamesConfirm, setWaitingForGamesConfirm] = useState(false);

  const handleCommand = (cmd, onChatOpen, onCVOpen, onGamesOpen) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return;

    const output = `${currentPath}> ${trimmedCmd}`;
    const newHistory = [...commandHistory, output];
    const cmdLower = trimmedCmd.toLowerCase();

    // Si está esperando confirmación para ejecutar chat
    if (waitingForChatConfirm) {
      if (cmdLower === 'si' || cmdLower === 's') {
        setCommandHistory([...newHistory, 'Ejecutando chat.exe...']);
        setWaitingForChatConfirm(false);
        setTimeout(() => {
          onChatOpen && onChatOpen();
        }, 500);
      } else {
        setCommandHistory([...newHistory]);
        setWaitingForChatConfirm(false);
      }
      setCurrentCommand('');
      return;
    }

    // Si está esperando confirmación para ejecutar CV
    if (waitingForCVConfirm) {
      if (cmdLower === 'si' || cmdLower === 's') {
        setCommandHistory([...newHistory, 'Ejecutando cv.exe...']);
        setWaitingForCVConfirm(false);
        setTimeout(() => {
          onCVOpen && onCVOpen();
        }, 500);
      } else {
        setCommandHistory([...newHistory]);
        setWaitingForCVConfirm(false);
      }
      setCurrentCommand('');
      return;
    }

    // Si está esperando confirmación para ejecutar JUEGOS
    if (waitingForGamesConfirm) {
      if (cmdLower === 'si' || cmdLower === 's') {
        setCommandHistory([...newHistory, 'Accediendo a juegos...']);
        setWaitingForGamesConfirm(false);
        setTimeout(() => {
          onGamesOpen && onGamesOpen();
        }, 500);
      } else {
        setCommandHistory([...newHistory]);
        setWaitingForGamesConfirm(false);
      }
      setCurrentCommand('');
      return;
    }

    // Comandos de limpieza
    if (cmdLower === COMMANDS.CLS || cmdLower === COMMANDS.CLEAR) {
      setCommandHistory([]);
    } 
    // Comando CD..
    else if (cmdLower === COMMANDS.CD_UP) {
      const pathParts = currentPath.split('\\');
      if (pathParts.length > 2) {
        pathParts.pop();
        setCurrentPath(pathParts.join('\\'));
      }
      setCommandHistory(newHistory);
    } 
    // Comando CD
    else if (cmdLower.startsWith(COMMANDS.CD + ' ')) {
      const dirName = trimmedCmd.substring(3).trim();
      if (dirName === '..') {
        const pathParts = currentPath.split('\\');
        if (pathParts.length > 2) {
          pathParts.pop();
          setCurrentPath(pathParts.join('\\'));
        }
        setCommandHistory(newHistory);
      } else if (dirName === '\\' || dirName === '/') {
        setCurrentPath(PATHS.root);
        setCommandHistory(newHistory);
      } else if (dirName) {
        const newPath = `${currentPath}\\${dirName.toUpperCase()}`;
        setCurrentPath(newPath);
        
        // Si entró al directorio CHAT, preguntar si quiere ejecutar
        if (dirName.toUpperCase() === 'CHAT') {
          setCommandHistory([
            ...newHistory,
            '',
            '¿Quiere ejecutar chat.exe? (S/N)',
          ]);
          setWaitingForChatConfirm(true);
        } 
        // Si entró al directorio CV, preguntar si quiere ejecutar
        else if (dirName.toUpperCase() === 'CV') {
          setCommandHistory([
            ...newHistory,
            '',
            '¿Quiere acceder a cv.exe? (S/N)',
          ]);
          setWaitingForCVConfirm(true);
        } 
        // Si entró al directorio JUEGOS, preguntar si quiere ejecutar
        else if (dirName.toUpperCase() === 'JUEGOS') {
          setCommandHistory([
            ...newHistory,
            '',
            '¿Quiere acceder a la lista de juegos? (S/N)',
          ]);
          setWaitingForGamesConfirm(true);
        } 
        else {
          setCommandHistory(newHistory);
        }
      }
    } 
    // Comando CD solo
    else if (cmdLower === COMMANDS.CD) {
      setCommandHistory([...newHistory, currentPath]);
    } 
    // Comando DIR
    else if (cmdLower === COMMANDS.DIR) {
      setCommandHistory([
        ...newHistory,
        `Volumen en la unidad C es ${SYSTEM_INFO.volume}`,
        `Numero de serie del volumen: ${SYSTEM_INFO.serialNumber}`,
        '',
        'Directorio de ' + currentPath,
        '',
        ...DIRECTORIES.map(dir => `<DIR>          ${dir}`),
        '               0 archivos',
        `               ${DIRECTORIES.length} dirs`,
      ]);
    } 
    // Comando HELP
    else if (cmdLower === COMMANDS.HELP) {
      setCommandHistory([
        ...newHistory,
        'Comandos disponibles:',
        '  DIR        - Lista archivos y directorios',
        '  CD [dir]   - Cambia de directorio',
        '  CD..       - Sube un nivel',
        '  CLS        - Limpia la pantalla',
        '  HELP       - Muestra esta ayuda',
        '',
        'Para ejecutar CHAT, usa: CD CHAT',
        'Para ver CV, usa: CD CV',
        'Para jugar, usa: CD JUEGOS',
      ]);
    } 
    // Comando no reconocido - ejecutar HELP automáticamente
    else {
      setCommandHistory([
        ...newHistory, 
        `Comando no reconocido: ${trimmedCmd}`,
        '',
        'Comandos disponibles:',
        '  DIR        - Lista archivos y directorios',
        '  CD [dir]   - Cambia de directorio',
        '  CD..       - Sube un nivel',
        '  CLS        - Limpia la pantalla',
        '  HELP       - Muestra esta ayuda',
        '',
        'Para ejecutar CHAT, usa: CD CHAT',
        'Para ver CV, usa: CD CV',
        'Para jugar, usa: CD JUEGOS',
      ]);
    }

    setCurrentCommand('');
  };

  const handleKeyPress = (e, onChatOpen, onCVOpen, onGamesOpen) => {
    if (e.key === 'Enter') {
      handleCommand(currentCommand, onChatOpen, onCVOpen, onGamesOpen);
    }
  };

  const resetConfirmation = () => {
    setWaitingForChatConfirm(false);
    setWaitingForCVConfirm(false);
    setWaitingForGamesConfirm(false);
  };

  const resetToSystem = () => {
    setCurrentPath(PATHS.system);
  };

  return {
    currentPath,
    commandHistory,
    currentCommand,
    setCurrentCommand,
    handleCommand,
    handleKeyPress,
    waitingForChatConfirm,
    waitingForCVConfirm,
    waitingForGamesConfirm,
    resetConfirmation,
    resetToSystem,
  };
};
