import { useState } from 'react';
import { useAccount, usePublicClient, useWriteContract, useWaitForTransactionReceipt, useReadContract } from 'wagmi';
import { USDC_CONTRACT } from '@/lib/contracts';
import { parseUnits } from 'viem';

export function requiresUSDCApproval(allowance: bigint | undefined, amount: bigint) {
  return (allowance ?? 0n) < amount;
}

export function useUSDCPayment(ownerAddress?: `0x${string}`) {
  const { address: connectedAddress } = useAccount();
  const publicClient = usePublicClient();
  const paymentOwner = ownerAddress ?? connectedAddress;
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>();

  const { writeContractAsync, isPending: isApprovePending, error: approveError } = useWriteContract();
  const { writeContractAsync: transfer, isPending: isTransferPending, error: transferError } = useWriteContract();
  const { isSuccess, isLoading: isConfirming } = useWaitForTransactionReceipt({ hash: txHash });
  const { data: balance, refetch: refetchBalance } = useReadContract({
    address: USDC_CONTRACT.address,
    abi: USDC_CONTRACT.abi,
    functionName: 'balanceOf',
    args: paymentOwner ? [paymentOwner] : undefined,
    query: { enabled: Boolean(paymentOwner) },
  });

  const approveUSDC = async (spender: `0x${string}`, amount: string) => {
    try {
      const tx = await (writeContractAsync as unknown as (c: unknown) => Promise<`0x${string}`>)({
        address: USDC_CONTRACT.address,
        abi: USDC_CONTRACT.abi,
        functionName: 'approve',
        args: [spender, parseUnits(amount, 6)],
      });
      return tx;
    } catch (err) {
      console.error('USDC approve failed:', err);
      throw err;
    }
  };

  const transferUSDC = async (to: `0x${string}`, amount: string) => {
    try {
      const tx = await (transfer as unknown as (c: unknown) => Promise<`0x${string}`>)({
        address: USDC_CONTRACT.address,
        abi: USDC_CONTRACT.abi,
        functionName: 'transfer',
        args: [to, parseUnits(amount, 6)],
      });
      setTxHash(tx);
      return tx;
    } catch (err) {
      console.error('USDC transfer failed:', err);
      throw err;
    }
  };

  const payWithUSDC = async (to: `0x${string}`, amount: string) => {
    try {
      if (!paymentOwner) {
        throw new Error('Connect a wallet before paying with USDC.');
      }
      if (!publicClient) {
        throw new Error('No wallet public client is available to verify USDC allowance.');
      }

      const amountUnits = parseUnits(amount, 6);
      const allowance = (await publicClient.readContract({
        address: USDC_CONTRACT.address,
        abi: USDC_CONTRACT.abi,
        functionName: 'allowance',
        args: [paymentOwner, to],
      })) as bigint;

      if (requiresUSDCApproval(allowance, amountUnits)) {
        const approveHash = await approveUSDC(to, amount);
        await publicClient.waitForTransactionReceipt({ hash: approveHash });
      }

      const tx = await transferUSDC(to, amount);
      return tx;
    } catch (err) {
      console.error('USDC payment failed:', err);
      throw err;
    }
  };

  return {
    approveUSDC,
    transferUSDC,
    payWithUSDC,
    balance: balance as bigint | undefined,
    isPending: isApprovePending || isTransferPending,
    isConfirming,
    isSuccess,
    txHash,
    error: approveError || transferError,
    refetchBalance,
  };
}

export function useUSDCBalance(address?: `0x${string}`) {
  const { data, isError, error, refetch } = useReadContract({
    address: USDC_CONTRACT.address,
    abi: USDC_CONTRACT.abi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: Boolean(address) },
  });

  return {
    balance: data as bigint | undefined,
    isError,
    error,
    refetch,
  };
}
