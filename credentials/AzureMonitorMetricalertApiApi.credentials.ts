import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureMonitorMetricalertApiApi implements ICredentialType {
        name = 'N8nDevAzureMonitorMetricalertApiApi';

        displayName = 'Azure Monitor Metricalert API';

        icon: Icon = { light: 'file:../nodes/AzureMonitorMetricalertApi/azure-monitor-metricalert-api.png', dark: 'file:../nodes/AzureMonitorMetricalertApi/azure-monitor-metricalert-api.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Monitor Metricalert API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
