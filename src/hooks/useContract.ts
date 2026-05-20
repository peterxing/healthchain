import { useState } from 'react';
import { useWriteContract, useReadContract, useWaitForTransactionReceipt } from 'wagmi';
import { HEALTHCHAIN_CONTRACT } from '@/lib/contracts';

function useContractWrite() {
  const { writeContractAsync, isPending, error: writeError } = useWriteContract();
  const [hash, setHash] = useState<`0x${string}` | undefined>(undefined);
  const { data: txHash, isSuccess } = useWaitForTransactionReceipt({ hash });

  const execute = async (functionName: string, args: unknown[]) => {
    try {
      const tx = await (writeContractAsync as unknown as (config: unknown) => Promise<`0x${string}`>)({
        address: HEALTHCHAIN_CONTRACT.address,
        abi: HEALTHCHAIN_CONTRACT.abi,
        functionName,
        args,
      });
      setHash(tx);
      return tx;
    } catch (err) {
      console.error(`${functionName} failed:`, err);
      throw err;
    }
  };

  return { execute, isPending, txHash, isSuccess, error: writeError };
}

export function useCreateRecord() {
  const { execute, isPending, txHash, isSuccess, error } = useContractWrite();

  const createRecord = async (ipfsHash: string, recordType: string) => {
    return execute('createRecord', [ipfsHash, recordType, BigInt(Date.now())]);
  };

  return { createRecord, isPending, txHash, isSuccess, error };
}

export function useGrantAccess() {
  const { execute, isPending, txHash, isSuccess, error } = useContractWrite();

  const grantAccess = async (recordId: bigint, grantee: `0x${string}`, expiresAt: bigint) => {
    return execute('grantAccess', [recordId, grantee, expiresAt]);
  };

  return { grantAccess, isPending, txHash, isSuccess, error };
}

export function useRevokeAccess() {
  const { execute, isPending, txHash, isSuccess, error } = useContractWrite();

  const revokeAccess = async (recordId: bigint, grantee: `0x${string}`) => {
    return execute('revokeAccess', [recordId, grantee]);
  };

  return { revokeAccess, isPending, txHash, isSuccess, error };
}

export function useHasAccess() {
  const { data, isError, error, refetch } = useReadContract({
    address: HEALTHCHAIN_CONTRACT.address,
    abi: HEALTHCHAIN_CONTRACT.abi,
    functionName: 'hasAccess',
  });

  return {
    hasAccess: data as boolean | undefined,
    isError,
    error,
    refetch,
  };
}

export function useGetRecord() {
  const { data, isError, error, refetch } = useReadContract({
    address: HEALTHCHAIN_CONTRACT.address,
    abi: HEALTHCHAIN_CONTRACT.abi,
    functionName: 'getRecord',
  });

  return {
    record: data as [bigint, string, string, string, bigint, boolean] | undefined,
    isError,
    error,
    refetch,
  };
}

export function useGetPatientRecords(patientAddress?: string) {
  const { data, isError, error, refetch, isLoading } = useReadContract({
    address: HEALTHCHAIN_CONTRACT.address,
    abi: HEALTHCHAIN_CONTRACT.abi,
    functionName: 'getPatientRecords',
    args: patientAddress ? [patientAddress as `0x${string}`] : undefined,
    query: {
      enabled: !!patientAddress,
    },
  });

  return {
    recordIds: data as bigint[] | undefined,
    isError,
    error,
    refetch,
    isLoading,
  };
}

export function useGetRecordDetails(recordId: bigint) {
  const { data, isError, error, refetch, isLoading } = useReadContract({
    address: HEALTHCHAIN_CONTRACT.address,
    abi: HEALTHCHAIN_CONTRACT.abi,
    functionName: 'getRecord',
    args: [recordId],
  });

  return {
    record: data as [bigint, string, string, string, bigint, boolean] | undefined,
    isError,
    error,
    refetch,
    isLoading,
  };
}
