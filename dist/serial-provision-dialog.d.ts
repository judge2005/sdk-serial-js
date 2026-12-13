import { LitElement, PropertyValues, TemplateResult } from "lit";
import "@material/web/dialog/dialog.js";
import "@material/web/iconbutton/filled-tonal-icon-button.js";
import "@material/web/iconbutton/icon-button.js";
import "@material/web/textfield/outlined-text-field.js";
import "@material/web/button/outlined-button.js";
import "@material/web/button/filled-button.js";
import "@material/web/progress/circular-progress.js";
import "@material/web/select/outlined-select.js";
import "@material/web/select/select-option.js";
import "@material/web/list/list.js";
import "@material/web/list/list-item.js";
import { Logger } from "./const.js";
declare class SerialProvisionDialog extends LitElement {
    port?: SerialPort;
    logger: Logger;
    learnMoreUrl?: TemplateResult;
    private _state;
    private _client?;
    private _busy;
    private _error?;
    private _selectedSsid;
    private _ssids?;
    private _showPassword;
    private _reprovision;
    private _hostname?;
    private _editingHostname;
    private _hostnameError?;
    private _deviceName?;
    private _editingDeviceName;
    private _deviceNameError?;
    private _unsubSSIDs?;
    private _selectSSID;
    private _inputSSID;
    private _inputPassword?;
    private _inputHostname?;
    private _inputDeviceName?;
    protected render(): TemplateResult<1>;
    _renderCloseAction(): TemplateResult<1>;
    _renderProgress(label: string): TemplateResult<1>;
    _renderMessage(icon: string, label: string): TemplateResult<1>;
    _renderImprovReady(): TemplateResult<1>;
    _renderDeviceInfo(): TemplateResult;
    private _togglePasswordVisibility;
    private get _showConfigureForm();
    private _syncScanning;
    private _stopScanning;
    private _saveHostname;
    private _saveDeviceName;
    private _provision;
    private _changeWifi;
    protected updated(changedProps: PropertyValues): void;
    private _connect;
    private _handleClose;
    disconnectedCallback(): void;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "improv-wifi-serial-provision-dialog": SerialProvisionDialog;
    }
}
export {};
