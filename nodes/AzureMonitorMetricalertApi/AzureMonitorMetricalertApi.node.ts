import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureMonitorMetricalertApi implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Monitor Metricalert API',
                name: 'N8nDevAzureMonitorMetricalertApi',
                icon: { light: 'file:./azure-monitor-metricalert-api.png', dark: 'file:./azure-monitor-metricalert-api.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Monitor client for metric alert CRUD operations.',
                defaults: { name: 'Azure Monitor Metricalert API' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureMonitorMetricalertApiApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
