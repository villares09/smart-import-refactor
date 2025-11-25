import * as vscode from 'vscode';
import { FileWatcher } from './fileWatcher';
import { ImportScanner } from './importScanner';
import { ImportUpdater } from './importUpdater';
import { PreviewProvider } from './previewProvider';

export function activate(context: vscode.ExtensionContext) {
    console.log('Smart Import Refactor extension is now active!');

    // Inicializar los componentes principales
    const scanner = new ImportScanner();
    const updater = new ImportUpdater();
    const previewProvider = new PreviewProvider();
    const fileWatcher = new FileWatcher(scanner, updater, previewProvider);

    // Registrar el watcher de archivos
    context.subscriptions.push(fileWatcher);

    // Comando: Escanear imports rotos
    const scanCommand = vscode.commands.registerCommand(
        'smart-import-refactor.scanBrokenImports',
        async () => {
            await vscode.window.withProgress(
                {
                    location: vscode.ProgressLocation.Notification,
                    title: 'Scanning for broken imports...',
                    cancellable: false
                },
                async (progress) => {
                    const brokenImports = await scanner.findBrokenImports();
                    
                    if (brokenImports.length === 0) {
                        vscode.window.showInformationMessage('✅ No broken imports found!');
                    } else {
                        const message = `Found ${brokenImports.length} broken import(s)`;
                        const action = await vscode.window.showWarningMessage(
                            message,
                            'Fix All',
                            'View Details'
                        );

                        if (action === 'Fix All') {
                            await vscode.commands.executeCommand('smart-import-refactor.fixAllImports');
                        } else if (action === 'View Details') {
                            previewProvider.showBrokenImports(brokenImports);
                        }
                    }
                }
            );
        }
    );

    // Comando: Arreglar todos los imports rotos
    const fixCommand = vscode.commands.registerCommand(
        'smart-import-refactor.fixAllImports',
        async () => {
            const brokenImports = await scanner.findBrokenImports();
            
            if (brokenImports.length === 0) {
                vscode.window.showInformationMessage('No broken imports to fix!');
                return;
            }

            const config = vscode.workspace.getConfiguration('smartImportRefactor');
            const showPreview = config.get<boolean>('showPreview', true);

            if (showPreview) {
                const proceed = await previewProvider.showChangesPreview(brokenImports);
                if (!proceed) {
                    return;
                }
            }

            await updater.fixBrokenImports(brokenImports);
            vscode.window.showInformationMessage(`✅ Fixed ${brokenImports.length} import(s)!`);
        }
    );

    context.subscriptions.push(scanCommand, fixCommand);

    // Mostrar mensaje de bienvenida
    vscode.window.showInformationMessage('Smart Import Refactor is ready! 🚀');
}

export function deactivate() {
    console.log('Smart Import Refactor extension is now deactivated');
}
