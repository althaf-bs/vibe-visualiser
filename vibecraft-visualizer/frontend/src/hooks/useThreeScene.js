import { useState, useCallback, useEffect } from 'react';
import { socket } from '../utils/socketInstance';

export const useThreeScene = () => {
    const [objects, setObjects] = useState([]);
    const [environment, setEnvironment] = useState({ vibe: 'tech', intensity: 5 });

    const spawnAsset = useCallback((commandData) => {
        console.log('✨ useThreeScene: Spawning assets:', commandData.assets);
        const newAssets = commandData.assets.map(asset => ({
            ...asset,
            createdAt: Date.now(),
            id: asset.id + '-' + Math.random().toString(36).substr(2, 9) // Ensure unique ID
        }));

        setObjects(prev => {
            // User requested "don't overlap", so we clear previous context visuals
            // We could fade them out, but for now, let's replace them to ensure clarity.
            return newAssets;
        });

        if (commandData.environment) {
            setEnvironment(commandData.environment);
        }
    }, []);

    const clearScene = useCallback(() => {
        console.log('🧹 useThreeScene: Clearing scene');
        setObjects([]);
    }, []);

    useEffect(() => {
        const handleVisualCommand = (command) => {
            console.log('🎨 FRONTEND in useThreeScene: Received visual command:', command);
            if (command.action === 'SPAWN') {
                spawnAsset(command.data);
            } else if (command.action === 'CLEAR') {
                clearScene();
            }
        };

        socket.on('visualCommand', handleVisualCommand);

        return () => {
            socket.off('visualCommand', handleVisualCommand);
        };
    }, [spawnAsset, clearScene]);

    // Cleanup old objects periodially
    useEffect(() => {
        const interval = setInterval(() => {
            setObjects(prev => {
                const now = Date.now();
                return prev.filter(obj => now - obj.createdAt < 30000);
            });
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return {
        objects,
        environment,
        spawnAsset,
        clearScene
    };
};
