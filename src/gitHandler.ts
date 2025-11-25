import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
import { exec } from 'child_process';
import { promisify } from 'util';

const execPromise = promisify(exec);

export class GitHandler {
    /**
     * Verifica si el workspace actual es un repositorio Git
     */
    async isGitRepository(): Promise<boolean> {
        const workspaceFolders = vscode.workspace.workspaceFolders;
        if (!workspaceFolders || workspaceFolders.length === 0) {
            return false;
        }

        const rootPath = workspaceFolders[0].uri.fsPath;
        const gitPath = path.join(rootPath, '.git');

        return fs.existsSync(gitPath);
    }

    /**
     * Ejecuta git mv para preservar el historial
     */
    async gitMove(oldPath: string, newPath: string): Promise<boolean> {
        try {
            const workspaceFolders = vscode.workspace.workspaceFolders;
            if (!workspaceFolders) {
                return false;
            }

            const rootPath = workspaceFolders[0].uri.fsPath;
            const relativeOldPath = path.relative(rootPath, oldPath);
            const relativeNewPath = path.relative(rootPath, newPath);

            // Ejecutar git mv
            await execPromise(`git mv "${relativeOldPath}" "${relativeNewPath}"`, {
                cwd: rootPath
            });

            console.log(`Git mv executed: ${relativeOldPath} -> ${relativeNewPath}`);
            return true;
        } catch (error) {
            console.error('Error executing git mv:', error);
            return false;
        }
    }

    /**
     * Verifica si un archivo está bajo control de Git
     */
    async isFileTracked(filePath: string): Promise<boolean> {
        try {
            const workspaceFolders = vscode.workspace.workspaceFolders;
            if (!workspaceFolders) {
                return false;
            }

            const rootPath = workspaceFolders[0].uri.fsPath;
            const relativePath = path.relative(rootPath, filePath);

            const { stdout } = await execPromise(`git ls-files "${relativePath}"`, {
                cwd: rootPath
            });

            return stdout.trim().length > 0;
        } catch (error) {
            return false;
        }
    }

    /**
     * Obtiene el estado de Git del workspace
     */
    async getGitStatus(): Promise<string> {
        try {
            const workspaceFolders = vscode.workspace.workspaceFolders;
            if (!workspaceFolders) {
                return '';
            }

            const rootPath = workspaceFolders[0].uri.fsPath;
            const { stdout } = await execPromise('git status --short', {
                cwd: rootPath
            });

            return stdout;
        } catch (error) {
            console.error('Error getting git status:', error);
            return '';
        }
    }

    /**
     * Agrega archivos al staging area de Git
     */
    async gitAdd(filePaths: string[]): Promise<boolean> {
        try {
            const workspaceFolders = vscode.workspace.workspaceFolders;
            if (!workspaceFolders) {
                return false;
            }

            const rootPath = workspaceFolders[0].uri.fsPath;
            const relativePaths = filePaths.map(p => path.relative(rootPath, p));

            await execPromise(`git add ${relativePaths.map(p => `"${p}"`).join(' ')}`, {
                cwd: rootPath
            });

            return true;
        } catch (error) {
            console.error('Error executing git add:', error);
            return false;
        }
    }

    /**
     * Verifica si hay cambios sin commitear
     */
    async hasUncommittedChanges(): Promise<boolean> {
        const status = await this.getGitStatus();
        return status.trim().length > 0;
    }

    /**
     * Crea un commit con los cambios de refactoring
     */
    async createRefactorCommit(message: string): Promise<boolean> {
        try {
            const workspaceFolders = vscode.workspace.workspaceFolders;
            if (!workspaceFolders) {
                return false;
            }

            const rootPath = workspaceFolders[0].uri.fsPath;
            await execPromise(`git commit -m "${message}"`, {
                cwd: rootPath
            });

            return true;
        } catch (error) {
            console.error('Error creating commit:', error);
            return false;
        }
    }

    /**
     * Obtiene el branch actual
     */
    async getCurrentBranch(): Promise<string> {
        try {
            const workspaceFolders = vscode.workspace.workspaceFolders;
            if (!workspaceFolders) {
                return '';
            }

            const rootPath = workspaceFolders[0].uri.fsPath;
            const { stdout } = await execPromise('git branch --show-current', {
                cwd: rootPath
            });

            return stdout.trim();
        } catch (error) {
            console.error('Error getting current branch:', error);
            return '';
        }
    }
}
