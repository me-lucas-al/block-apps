import { PutCommand } from '@aws-sdk/lib-dynamodb'
import type {
  DeviceStatus,
  DeviceStore,
  ReportedDevice,
} from '../../../devices/contracts/DeviceStore'
import { userPartitionKey } from '../keys/partitionKeys'
import { DEVICE_SORT_PREFIX, deviceSortKey } from '../keys/sortKeys'
import { queryAllPages } from '../queryAllPages'
import type { TableContext } from '../TableContext'
import { toReportedDevice } from './toReportedDevice'

export class DynamoDeviceStore implements DeviceStore {
  constructor(private readonly context: TableContext) {}

  async listDevicesByUser(userId: string): Promise<ReportedDevice[]> {
    const storedDevices = await queryAllPages(this.context, {
      KeyConditionExpression: 'pk = :pk AND begins_with(sk, :prefix)',
      ExpressionAttributeValues: { ':pk': userPartitionKey(userId), ':prefix': DEVICE_SORT_PREFIX },
    })
    return storedDevices.map(toReportedDevice)
  }

  async saveStatus(userId: string, status: DeviceStatus, reportedAt: string): Promise<void> {
    await this.context.client.send(
      new PutCommand({
        TableName: this.context.tableName,
        Item: {
          pk: userPartitionKey(userId),
          sk: deviceSortKey(status.deviceId),
          ...status,
          lastSeen: reportedAt,
        },
      }),
    )
  }
}
